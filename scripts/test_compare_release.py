import unittest
from compare_release import compare, official

def tree(ids, edges=()):
    return {"schema":"poe2-normalized-tree-v1","nodes":[{"skillHash":i} for i in ids],"edges":list(edges)}

def node(id, h, x, y, **kw):
    return {"id":id,"oldId":"O"+str(h),"x":x,"y":y,"identityStatus":"visuellement identique","change":"visual_match",**kw}

class ComparisonTests(unittest.TestCase):
    def setUp(self):
        self.graph={"schema":"poe2-preview-graph-v1","nodes":[node("A",1,10,10),node("B",2,30,10),node("C",3,50,10)],"edges":[{"a":"A","b":"B","status":"confirmed"},{"a":"B","b":"C","status":"absent"}],"projectedEdges":[]}
        self.old=tree([1,2,3])
        self.new=tree([1,2],[(1,2)])
    def test_hash_survival_is_not_accuracy(self):
        r=compare(self.graph,self.old,self.new)
        self.assertEqual(r["nodeCounts"],{"hash_survives_position_unverified":2,"hash_missing_in_release":1})
        self.assertEqual(r["edgeCounts"]["observed"],{"endpoint_unverified":2})
    def test_registered_edges(self):
        r=compare(self.graph,self.old,self.new,{"1":[10,10],"2":[30,10]})
        self.assertEqual(r["nodeCounts"]["position_consistent"],2)
        self.assertEqual(r["edgeCounts"]["observed"],{"consistent":1,"endpoint_unverified":1})
    def test_ambiguity(self):
        r=compare(self.graph,self.old,self.new,{"1":[10,10],"2":[12,10]})
        self.assertEqual(r["nodeCounts"]["position_ambiguous"],1)
        self.assertEqual(r["nodeCounts"]["position_discrepancy"],1)
    def test_invalid_edge(self):
        with self.assertRaises(ValueError):
            official(tree([1],[(1,2)]))

if __name__=="__main__":
    unittest.main()
