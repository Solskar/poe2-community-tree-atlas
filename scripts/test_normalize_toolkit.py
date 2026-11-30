import unittest
from normalize_toolkit import normalize
from compare_release import compare

class ToolkitAdapterTests(unittest.TestCase):
    def test_numeric_keys_and_bidirectional_edges(self):
        raw = {"nodes": {
            "10": {"skill": 10, "name": "A", "x": 1, "y": 2, "out": ["20"]},
            "20": {"skill": 20, "name": "B", "x": 3, "y": 4, "in": [10]},
            "30": {"skill": 30, "name": "Override"}
        }}
        result = normalize(raw)
        self.assertEqual(len(result["nodes"]), 3)
        self.assertEqual(result["edges"], [(10, 20)])
        self.assertEqual(result["normalizationNotes"]["nodesWithoutCoordinates"], 1)
        self.assertEqual(result["nodes"][0]["x"], 1)

    def test_root_and_self_loop(self):
        result = normalize({"nodes": {
            "root": {"out": ["10"]},
            "10": {"skill": 10, "out": ["10", "20"], "in": ["root"]},
            "20": {"skill": 20}
        }})
        self.assertEqual(result["edges"], [(10, 20)])
        self.assertEqual(result["normalizationNotes"]["virtualRootLinksExcluded"], ["10"])
        self.assertEqual(result["normalizationNotes"]["selfLoopsExcluded"], ["10"])

    def test_bad_key(self):
        with self.assertRaises(ValueError):
            normalize({"nodes": {"10": {"skill": 20}}})

    def test_dangling_edge(self):
        with self.assertRaises(ValueError):
            normalize({"nodes": {"10": {"skill": 10, "out": [20]}}})

    def test_identity_control(self):
        old = normalize({"nodes": {
            "10": {"skill": 10, "x": 1, "y": 2, "out": [20]},
            "20": {"skill": 20, "x": 3, "y": 4}
        }})
        graph = {"schema": "poe2-preview-graph-v1", "nodes": [
            {"id": "B1", "oldId": "O10", "x": 10, "y": 20},
            {"id": "B2", "oldId": "O20", "x": 30, "y": 40}
        ], "edges": [{"a": "B1", "b": "B2", "status": "confirmed"}]}
        report = compare(graph, old, old, {"10": [10, 20], "20": [30, 40]})
        self.assertEqual(report["nodeCounts"], {"position_consistent": 2})
        self.assertEqual(report["edgeCounts"]["observed"], {"consistent": 1})

if __name__ == "__main__":
    unittest.main()
