const $=id=>document.getElementById(id), oldList=Object.entries(OLD), betaList=Object.entries(BETA), cv=[$('left'),$('right')], image=new Image(), atlas=new Image();
const I={subtitle:['Référence 0.5 / aperçu 1.0 · Cartographie visuelle collaborative · Non officiel','0.5 reference / 1.0 preview · Collaborative visual mapping · Unofficial'],exportDelta:['Exporter ma contribution','Export my contribution'],exportAll:['JSON complet','Full JSON'],import:['Importer JSON','Import JSON'],search:['Nom ou code O… / B… / J…','Name or O… / B… / J…'],find:['Centrer','Locate'],monk:['Zone Monk','Monk area'],all:['Vue globale','Whole tree'],sync:['Vues liées','Linked views'],markers:['Repères bêta','Beta markers'],codes:['Codes','Codes'],hideDone:['Masquer les cercles associés','Hide mapped rings'],links:['Liens historiques projetés','Projected historical links'],brightness:['Luminosité','Brightness'],modeMatch:['1 · Rapprocher','1 · Match nodes'],modeNew:['2 · Nouveaux passifs','2 · New nodes'],modeReview:['3 · Vérifier','3 · Review'],undo:['Annuler','Undo'],oldMap:['0.5 · Référence GGG','0.5 · GGG reference'],betaMap:['1.0 · Capture bêta','1.0 · Preview capture'],oldNode:['Ancien passif','Old node'],betaNode:['Passif bêta','Beta node'],change:['Nature du changement','Change type'],confidence:['Confiance visuelle','Visual confidence'],note:['Note','Note'],notePh:['Facultative','Optional'],auto:['Auto','Auto match'],match:['Associer','Match'],notFound:['Introuvable','Not found'],clear:['Désélectionner','Clear'],newSelection:['Repère bêta sélectionné','Selected beta marker'],newHint:['Clic à droite ; Maj + clic pour placer un repère exact.','Click on the right; Shift+click to place an exact marker.'],nodeKind:['Type de passif','Node type'],family:['Famille supposée','Suspected family'],newConfidence:['Confiance dans l’identification','Classification confidence'],nodeName:['Nom (si connu)','Name (if known)'],observed:['Texte observé / indices / source (facultatif)','Observed text / visual clues / source (optional)'],newNotePh:['Icône, couleur, tooltip, lien ou minutage de la vidéo…','Icon, colour, tooltip, video URL or timestamp…'],saveNew:['Enregistrer le nouveau passif','Save new node'],next:['Voir le suivant','Next'],confirm:['Confirmer','Confirm'],reject:['Refuser','Reject'],skip:['Passer','Skip'],help:['Mode d’emploi et provenance des données','How to contribute / data provenance'],help1:['Rapprocher : clique sur un passif 0.5 puis son équivalent 1.0. Choisis la confiance et la nature du changement avant le second clic, ou désactive Auto. Molette = zoom ; glisser = déplacer.','Match: click a 0.5 node and its 1.0 counterpart. Set confidence and change type before the second click, or turn Auto off. Scroll to zoom; drag to pan.'],help2:['Nouveaux passifs : clique sur la carte 1.0, utilise Maj + clic si aucun repère ne correspond, puis renseigne son type et sa famille supposée. Un passif non rapproché n’est pas nécessairement nouveau. En cas de doute, laisse « inconnu ».','New nodes: click the 1.0 map, Shift+click if no marker fits, then enter its suspected kind and family. An unmatched node is not necessarily new. Use Unknown when unsure.'],help3:['Vérifier : confirme, refuse ou passe les rapprochements incertains. Une identité visuelle ne confirme ni les valeurs, ni les connexions. Les traits projetés sont des hypothèses, pas des chemins validés.','Review: confirm, reject or skip uncertain matches. Visual identity confirms neither values nor links. Projected lines are hypotheses, not validated paths.'],help4:['Données : export historique GGG (3 910 nodes filtrés), capture de l’aperçu 1.0, 60 sockets annotés par la communauté et relevés visuels initiaux. Images et données de jeu : Grinding Gear Games. O = identifiant historique ; B-C = candidat automatique ; B-P = coordonnées sur la capture ; J = socket annoté. Les B/J ne sont pas des IDs officiels.','Data: historical GGG export (3,910 filtered nodes), 1.0 preview capture, 60 community-annotated sockets and initial visual matches. Game assets and data: Grinding Gear Games. O = historical ID; B-C = automatic candidate; B-P = screenshot coordinates; J = annotated socket. B/J are not official IDs.'],help5:['Travail local, aucun serveur ni compte. Exporte « ma contribution » pour partager uniquement les ajouts et modifications depuis la base intégrée. Les conflits d’import sont isolés. Le JSON complet sert de sauvegarde.','Local only, no server or account. Export my contribution to share only additions and changes from the embedded baseline. Import conflicts are isolated. Full JSON is a backup.'],contributor:['Contributeur (pseudo facultatif)','Contributor (optional nickname)'],legendMatch:['Rapproché','Matched'],legendUnsure:['Incertain','Uncertain'],legendNew:['Nouveau passif supposé','New node candidate'],legendReplace:['Remplacement','Replacement'],legendSocket:['Socket annoté','Annotated socket'],tabMatches:['Rapprochements','Matches'],tabNew:['Nouveaux passifs','New nodes'],tabPending:['Restants','Remaining'],tabConflicts:['Conflits d’import','Import conflicts'],tabText:['Texte copiable','Copyable text'],filter:['Filtrer la liste','Filter list'],copy:['Copier le texte','Copy text'],onlyMine:['Modifications seules','Changes only']};
let edgeRecords=[],edgePick=[null,null];
let lang='en', mode='match',tab='matches',page=0,views=[{x:1430,y:830,z:2},{x:1430,y:830,z:2}], selection=[null,null],entries=[],manual={},newNodes=[],conflicts=[],history=[],drag=null,hover=[null,null],scheduled=false,lastSide=0,reviewOld=null,newPick=null;
const OLD_STORE='poe2_community_atlas_v5_20261130',STORE='poe2_community_atlas_v7_20261130', BASE_ID='poe2-05-10preview-20261130-1137', PAGE=75, clone=x=>JSON.parse(JSON.stringify(x)), clean=s=>String(s||'').replace(/\[([^\]|]+)\|([^\]]+)\]/g,'$2').replace(/\[([^\]]+)\]/g,'$1');
const DE_UI={
  "subtitle": "Referenz 0.5 / Vorschau 1.0 · Gemeinsame visuelle Kartierung · Inoffiziell",
  "exportDelta": "Meinen Beitrag exportieren",
  "exportAll": "Vollständiges JSON",
  "import": "JSON importieren",
  "search": "Name oder Code O… / B… / J…",
  "find": "Zentrieren",
  "monk": "Mönch-Bereich",
  "all": "Gesamter Baum",
  "sync": "Ansichten koppeln",
  "markers": "Beta-Markierungen",
  "codes": "Codes",
  "hideDone": "Zugeordnete Kreise ausblenden",
  "links": "Projizierte historische Verbindungen",
  "brightness": "Helligkeit",
  "modeMatch": "1 · Zuordnen",
  "modeNew": "2 · Neue Passive",
  "modeReview": "3 · Prüfen",
  "undo": "Rückgängig",
  "oldMap": "0.5 · GGG-Referenz",
  "betaMap": "1.0 · Vorschauaufnahme",
  "oldNode": "Alter Passivknoten",
  "betaNode": "Beta-Passivknoten",
  "change": "Art der Änderung",
  "confidence": "Visuelle Sicherheit",
  "note": "Notiz",
  "notePh": "Optional",
  "auto": "Automatisch zuordnen",
  "match": "Zuordnen",
  "notFound": "Nicht gefunden",
  "clear": "Auswahl aufheben",
  "newSelection": "Ausgewählte Beta-Markierung",
  "newHint": "Rechts klicken; Umschalt+Klick setzt eine genaue Markierung.",
  "nodeKind": "Knotentyp",
  "family": "Vermutete Kategorie",
  "newConfidence": "Sicherheit der Einordnung",
  "nodeName": "Name (falls bekannt)",
  "observed": "Beobachteter Text / Hinweise / Quelle (optional)",
  "newNotePh": "Symbol, Farbe, Tooltip, Video-URL oder Zeitstempel…",
  "saveNew": "Neuen Knoten speichern",
  "next": "Weiter",
  "confirm": "Bestätigen",
  "reject": "Ablehnen",
  "skip": "Überspringen",
  "help": "Mitmachen / Datenherkunft",
  "help1": "Zuordnen: Klicke auf einen Knoten aus 0.5 und sein Gegenstück in 1.0. Lege Sicherheit und Änderungsart vor dem zweiten Klick fest oder deaktiviere die Automatik. Mausrad zum Zoomen, Ziehen zum Verschieben.",
  "help2": "Neue Passive: Klicke auf die 1.0-Karte. Falls keine Markierung passt, verwende Umschalt+Klick und gib den vermuteten Typ und die Kategorie an. Ein nicht zugeordneter Knoten ist nicht unbedingt neu. Wähle im Zweifel Unbekannt.",
  "help3": "Prüfen: Bestätige, lehne ab oder überspringe unsichere Zuordnungen. Visuelle Übereinstimmung bestätigt weder Werte noch Verbindungen. Projizierte Linien sind Hypothesen.",
  "help4": "Daten: historischer GGG-Export (3.910 gefilterte Knoten), 1.0-Vorschauaufnahme, 60 von der Community markierte Sockel und erste visuelle Zuordnungen. Spielgrafiken und Daten: Grinding Gear Games. O = historische ID; B-C = automatischer Kandidat; B-P = Bildkoordinaten; J = markierter Sockel. B/J sind keine offiziellen IDs.",
  "help5": "Lokale Arbeit. Exportiere deinen JSON-Beitrag. Importierte Beiträge warten auf Prüfung. Das vollständige JSON dient als Sicherung; verwende Sicherung wiederherstellen, um es zu laden.",
  "contributor": "Mitwirkender (optionaler Nickname)",
  "legendMatch": "Zugeordnet",
  "legendUnsure": "Unsicher",
  "legendNew": "Neuer Knotenkandidat",
  "legendReplace": "Ersetzung",
  "legendSocket": "Markierter Sockel",
  "tabMatches": "Zuordnungen",
  "tabNew": "Neue Passive",
  "tabPending": "Übrige",
  "tabConflicts": "Importprüfung",
  "tabText": "Kopierbarer Text",
  "filter": "Liste filtern",
  "copy": "Text kopieren",
  "onlyMine": "Nur Änderungen",
  "modeEdges": "4 · Verbindungen",
  "showEdges": "Beobachtete Verbindungen",
  "edgeA": "Erster Beta-Knoten",
  "edgeB": "Zweiter Beta-Knoten",
  "edgeStatus": "Beobachtung",
  "edgeSource": "Beleg / Video-Zeitstempel (optional)",
  "edgeChain": "Kettenmodus",
  "edgeAuto": "Automatisch beim zweiten Klick",
  "edgeSave": "Verbindung speichern",
  "edgeHelp": "Klicke auf zwei BENACHBARTE Passive auf der 1.0-Karte. Umschalt+Klick setzt eine genaue Markierung. Im Kettenmodus bleibt der letzte Knoten als Start erhalten. Grün = sichtbar, Orange = wahrscheinlich, Grau = unsicher, Rot gestrichelt = nicht vorhanden. Linien sind schematisch.",
  "tabEdges": "Verbindungen",
  "exportGraph": "Entwicklergraph",
  "betaBackground": "1.0-Hintergrundbild",
  "graphRecorded": "Nur Graph: erfasste Knoten",
  "graphConfirmed": "Nur bestätigte Verbindungen",
  "inspectOld": "0.5 · Historische Werte",
  "inspectBeta": "1.0 · Knotendetails",
  "inspectReadOnly": "Historische Referenz · schreibgeschützt",
  "inspectEdit": "1.0-Knoten bearbeiten",
  "inspectPair": "Gegenstück anzeigen",
  "insCert": "Sicherheit der Werte",
  "insStats": "1.0-Werte · einer pro Zeile",
  "insSource": "Quelle (URL, Video, Zeitstempel, Screenshot)",
  "insSave": "Details speichern",
  "insCancel": "Bearbeitung abbrechen",
  "arbTitle": "5 · Beiträge prüfen",
  "arbAll": "Alle Vorschläge",
  "arbConflicts": "Konflikte",
  "arbNew": "Konfliktfrei",
  "arbLocate": "Auf Karten anzeigen",
  "arbLocal": "Meine aktuelle Datenbasis",
  "arbIncoming": "Vorschlag des Mitwirkenden",
  "arbNote": "Begründung (optional)",
  "arbAccept": "Vorschlag annehmen",
  "arbReject": "Eigene Daten behalten / ablehnen",
  "arbBatch": "Konfliktfreie Ergänzungen annehmen",
  "arbLog": "Entscheidungsprotokoll",
  "arbPolicy": "Importe ändern aktive Daten erst nach Prüfung. Ergänzungen werden erneut geprüft. Quellen und abgelehnte Vorschläge bleiben im Protokoll.",
  "restoreBackup": "Sicherung wiederherstellen",
  "exportPob": "PoB-Export · Vorschau",
  "submitContribution": "Meinen Beitrag einreichen",
  "contributionIntro": "Auch wenige Beobachtungen helfen! So reichst du sie ein.",
  "contributionStep1": "Lade deine JSON-Beitragsdatei herunter.",
  "contributionStep2": "Öffne das GitHub-Formular (kostenloses Konto erforderlich, keine Programmierung).",
  "contributionForm": "GitHub-Beitragsformular öffnen ↗",
  "contributionStep3": "Ziehe die JSON-Datei in das vorgesehene Feld, bestätige die Bedingungen und klicke auf Create.",
  "contributionPrivacy": "Dein Beitrag ist öffentlich und wird vor der Übernahme geprüft. Teile keine privaten Daten.",
  "contributionLocal": "Der Download sendet oder löscht keine Änderungen. Die Zahlen zeigen exportierbare Datensätze seit der ursprünglichen Basis einschließlich angenommener Importe."
};
const DE_TEXT={
  "Unknown": "Unbekannt",
  "Small passive": "Kleiner Passivknoten",
  "Notable": "Bedeutender Passivknoten",
  "Keystone": "Schlüsselfertigkeit",
  "Jewel Socket": "Juwelensockel",
  "Attribute / junction": "Attribut / Kreuzung",
  "Class start": "Klassenstart",
  "Non-allocatable decoration": "Nicht zuweisbare Dekoration",
  "Other": "Sonstiges",
  "Chaos / Wither / Decay": "Chaos / Verdorren / Verfall",
  "Mana / recovery / leech": "Mana / Wiederherstellung / Raub",
  "Evasion / Deflection": "Ausweichen / Ablenkung",
  "Energy Shield / Divinity": "Energieschild / Göttlichkeit",
  "Life / regeneration": "Leben / Regeneration",
  "Armour / mitigation": "Rüstung / Schadensminderung",
  "Attack / speed / melee": "Angriff / Tempo / Nahkampf",
  "Spell / cast speed": "Zauber / Zaubertempo",
  "Weapon / weapon type": "Waffen / Waffentyp",
  "Projectiles / accuracy": "Projektile / Treffgenauigkeit",
  "Elemental / fire / cold / lightning": "Elementar / Feuer / Kälte / Blitz",
  "Ailments / poison / ignite / bleed": "Beeinträchtigungen / Gift / Entzünden / Blutung",
  "Critical hits": "Kritische Treffer",
  "Flasks / charms": "Fläschchen / Talismane",
  "Buffs / Herald / duration / Archon": "Verstärkungen / Herold / Dauer / Archon",
  "Minions / companions / totems": "Diener / Gefährten / Totems",
  "Curses / marks": "Flüche / Male",
  "Attributes / pathing": "Attribute / Pfade",
  "Resistances": "Widerstände",
  "Jewels / sockets": "Juwelen / Sockel",
  "Visually identical": "Visuell identisch",
  "Likely": "Wahrscheinlich",
  "Uncertain": "Unsicher",
  "Tooltip text available": "Tooltip-Text verfügbar",
  "Visible / confirmed": "Sichtbar / bestätigt",
  "Absent / removed": "Fehlend / entfernt",
  "Auto detect": "Automatisch erkennen",
  "Visual match": "Visuelle Übereinstimmung",
  "Moved (same identity)": "Verschoben (gleiche Identität)",
  "Replaced by socket": "Durch Sockel ersetzt",
  "Old socket repurposed": "Alter Sockel umgewidmet",
  "Replaced by different node": "Durch anderen Knoten ersetzt",
  "Unknown / not entered": "Unbekannt / nicht erfasst",
  "Estimated": "Geschätzt",
  "Transcribed preview tooltip": "Abgeschriebener Vorschau-Tooltip",
  "Published official source": "Veröffentlichte offizielle Quelle",
  "Shift+click to place a marker": "Umschalt+Klick setzt eine Markierung",
  "Hover: code, name and historical stats": "Mauszeiger: Code, Name und historische Werte",
  "Candidate marker": "Kandidatenmarkierung",
  "Identity and values not official": "Identität und Werte nicht offiziell",
  "Matched: ": "Zugeordnet: ",
  "Select a visible node on the beta map.": "Wähle einen sichtbaren Knoten auf der Beta-Karte.",
  "Click Next.": "Klicke auf Weiter.",
  "Click a node on each map.": "Klicke einen Knoten auf jeder Karte an.",
  "Use the 1.0 map.": "Verwende die 1.0-Karte.",
  "Use the beta map.": "Verwende die Beta-Karte.",
  "This marker is declared new. Remove that record before matching.": "Diese Markierung gilt als neu. Entferne den Eintrag vor der Zuordnung.",
  "Replace the existing match?": "Bestehende Zuordnung ersetzen?",
  "This marker is not an annotated socket. Record as suspected socket?": "Diese Markierung ist kein markierter Sockel. Als vermuteten Sockel erfassen?",
  "Another record is within 4 px: ": "Ein anderer Eintrag liegt innerhalb von 4 Pixeln: ",
  ". Continue?": ". Fortfahren?",
  "Saved: ": "Gespeichert: ",
  "This marker is already matched. Use replacement or remove the match.": "Diese Markierung ist bereits zugeordnet. Verwende Ersetzung oder entferne die Zuordnung.",
  "Add tooltip text or its source.": "Füge den Tooltip-Text oder seine Quelle hinzu.",
  "New node candidate saved: ": "Neuer Knotenkandidat gespeichert: ",
  "Review: ": "Prüfung: ",
  "No matches left to review.": "Keine Zuordnungen mehr zu prüfen.",
  "to review": "zu prüfen",
  "No match selected": "Keine Zuordnung gewählt",
  "visual matches": "visuelle Zuordnungen",
  "replacements": "Ersetzungen",
  "new candidates": "neue Kandidaten",
  "conflicts": "Konflikte",
  "visually confirmed edges": "visuell bestätigte Verbindungen",
  "changes from baseline": "Änderungen gegenüber der Basis",
  "links": "Verbindungen",
  "markers": "Markierungen",
  "No result.": "Kein Ergebnis.",
  "Exported: ": "Exportiert: ",
  "matches": "Zuordnungen",
  "edges": "Verbindungen",
  "added": "hinzugefügt",
  "identical": "identisch",
  "Use this edge observation?": "Diese Verbindungsbeobachtung verwenden?",
  "Apply this proposal? Incompatible matches will be marked rejected.": "Vorschlag übernehmen? Unvereinbare Zuordnungen werden abgelehnt.",
  "Conflict resolved.": "Konflikt gelöst.",
  "Click two adjacent nodes on the 1.0 map.": "Klicke zwei benachbarte Knoten auf der 1.0-Karte an.",
  "Last action undone.": "Letzte Aktion rückgängig gemacht.",
  "Text copied.": "Text kopiert.",
  "Same position.": "Gleiche Position.",
  "Long edge: check that no intermediate passive is missing. Continue?": "Lange Verbindung: Prüfe, ob kein Zwischenknoten fehlt. Fortfahren?",
  "A marker lies along the segment. Check intermediate nodes. Continue?": "Eine Markierung liegt auf der Strecke. Prüfe Zwischenknoten. Fortfahren?",
  "Edge saved: ": "Verbindung gespeichert: ",
  "Graph exported. ": "Graph exportiert. ",
  "confirmed undisputed edges": "bestätigte konfliktfreie Verbindungen",
  "projected identity": "projizierte Identität",
  "Unidentified marker": "Nicht identifizierte Markierung",
  "Type: ": "Typ: ",
  "Status: ": "Status: ",
  "Source: ": "Quelle: ",
  "1.0 stats not entered": "1.0-Werte nicht erfasst",
  "Observation: ": "Beobachtung: ",
  "0.5 projection — not confirmed for 1.0": "0.5-Projektion — für 1.0 nicht bestätigt",
  "No stats": "Keine Werte",
  "Click a passive on the 0.5 map.": "Klicke einen Passivknoten auf der 0.5-Karte an.",
  "Click a passive on the 1.0 map.": "Klicke einen Passivknoten auf der 1.0-Karte an.",
  "Beta details saved.": "Beta-Details gespeichert.",
  "pending": "ausstehend",
  "Anonymous": "Anonym",
  "Non-conflicting addition": "Konfliktfreie Ergänzung",
  "No pending proposals.": "Keine ausstehenden Vorschläge.",
  "Changed fields: ": "Geänderte Felder: ",
  "This proposal may replace existing records. Confirm?": "Dieser Vorschlag kann bestehende Einträge ersetzen. Bestätigen?",
  "Accept non-conflicting additions only?": "Nur konfliktfreie Ergänzungen annehmen?",
  "additions accepted": "Ergänzungen angenommen",
  "1.0 details": "1.0-Details",
  "decisions": "Entscheidungen",
  "proposals pending": "ausstehende Vorschläge",
  "identical / already handled": "identisch / bereits bearbeitet",
  "Replace active database with this full backup? Export your current data first if needed.": "Aktive Datenbasis durch diese vollständige Sicherung ersetzen? Exportiere bei Bedarf zuerst deine aktuellen Daten.",
  "Backup restored.": "Sicherung wiederhergestellt.",
  "PoB fragment exported (not directly loadable). ": "PoB-Fragment exportiert (nicht direkt ladbar). ",
  "Changed matches": "Geänderte Zuordnungen",
  "New candidates": "Neue Kandidaten",
  "Edge observations": "Verbindungsbeobachtungen",
  "Node details": "Knotendetails",
  "Select a mode to contribute.": "Wähle einen Modus zum Mitwirken."
};
const t=(fr,en)=>lang==='fr'?fr:lang==='de'?(DE_TEXT[en]??en):en, tr=k=>lang==='de'?(DE_UI[k]??I[k]?.[1]??k):(I[k]?.[lang==='fr'?0:1]||k);
const KINDS=[['unknown','Inconnu','Unknown'],['small','Petit passif','Small passive'],['notable','Notable','Notable'],['keystone','Keystone','Keystone'],['jewel','Jewel Socket','Jewel Socket'],['attribute','Attribut / carrefour','Attribute / junction'],['class_start','Départ de classe','Class start'],['decorative','Décor non allouable','Non-allocatable decoration'],['other','Autre','Other']];
const FAMILIES=[['unknown','Inconnue','Unknown'],['chaos','Chaos / Wither / Decay','Chaos / Wither / Decay'],['mana','Mana / récupération / leech','Mana / recovery / leech'],['evasion','Évasion / Deflection','Evasion / Deflection'],['es','Energy Shield / Divinity','Energy Shield / Divinity'],['life','Vie / régénération','Life / regeneration'],['armour','Armure / mitigation','Armour / mitigation'],['attack','Attaque / vitesse / mêlée','Attack / speed / melee'],['spell','Sorts / vitesse de lancement','Spell / cast speed'],['weapon','Armes / type spécifique','Weapon / weapon type'],['projectile','Projectiles / précision','Projectiles / accuracy'],['elemental','Élémentaire / feu / froid / foudre','Elemental / fire / cold / lightning'],['ailment','Altérations / poison / ignite / bleed','Ailments / poison / ignite / bleed'],['crit','Critique','Critical hits'],['flask','Flacons / charmes','Flasks / charms'],['buff','Buffs / Herald / durée / Archon','Buffs / Herald / duration / Archon'],['minion','Minions / compagnons / totems','Minions / companions / totems'],['curse','Malédictions / marques','Curses / marks'],['attribute','Attributs / cheminement','Attributes / pathing'],['resistance','Résistances','Resistances'],['jewel','Joyaux / sockets','Jewels / sockets'],['other','Autre','Other']];
const CONF=[['visuellement identique','Identique visuellement','Visually identical'],['probable','Probable','Likely'],['incertain','Incertain','Uncertain']];
const NCONF=[['incertain','Incertain','Uncertain'],['probable','Probable','Likely'],['tooltip','Texte du tooltip disponible','Tooltip text available']];
const ECONF=[['confirmed','Visible / confirmé','Visible / confirmed'],['probable','Probable','Likely'],['uncertain','Incertain','Uncertain'],['absent','Liaison absente / supprimée','Absent / removed']];
Object.assign(I,{modeEdges:['4 · Connexions','4 · Connections'],showEdges:['Liaisons relevées','Observed edges'],edgeA:['Premier node bêta','First beta node'],edgeB:['Second node bêta','Second beta node'],edgeStatus:['Observation','Observation'],edgeSource:['Indice / minutage vidéo (facultatif)','Evidence / video timestamp (optional)'],edgeChain:['Chaîner les liens','Chain mode'],edgeAuto:['Auto au 2e clic','Auto on second click'],edgeSave:['Enregistrer le lien','Save edge'],edgeHelp:['Clique sur deux passifs ADJACENTS de la carte 1.0. Maj + clic pour créer un repère exact. En mode chaîne, le dernier node devient le départ suivant. Vert = visible, orange = probable, gris = incertain, rouge pointillé = absent. Les traits sont schématiques, pas le tracé des courbes.','Click two ADJACENT passives on the 1.0 map. Shift+click for an exact marker. Chain mode retains the last node as the next start. Green = visible, orange = likely, grey = uncertain, dashed red = absent. Lines are schematic, not the original curves.'],tabEdges:['Connexions','Connections'],exportGraph:['Graphe développeur','Developer graph']});
const CHANGES=[['auto','Détection automatique','Auto detect'],['visual_match','Identité visuelle','Visual match'],['moved','Déplacé (même identité)','Moved (same identity)'],['replaced_by_socket','Remplacé par socket','Replaced by socket'],['old_socket_repurposed','Ancien socket remplacé','Old socket repurposed'],['replaced_by_node','Remplacé par autre passif','Replaced by different node']];
const fmt=(arr,v)=>{let a=arr.find(x=>x[0]===v);return a?t(a[1],a[2]):v||'—'};
function options(id,arr,fallback){let el=$(id),v=el.value||fallback;el.replaceChildren(...arr.map(a=>new Option(t(a[1],a[2]),a[0])));el.value=arr.some(a=>a[0]===v)?v:fallback;}
function setLanguage(l){lang=['en','fr','de'].includes(l)?l:'en';document.documentElement.lang=lang;$('lang').value=lang;document.querySelectorAll('[data-i]').forEach(e=>e.textContent=tr(e.dataset.i));document.querySelectorAll('[data-ph]').forEach(e=>e.placeholder=tr(e.dataset.ph));options('changeType',CHANGES,'auto');options('confidence',CONF,'visuellement identique');options('kind',KINDS,'unknown');options('family',FAMILIES,'unknown');options('newConfidence',NCONF,'incertain');options('edgeStatus',ECONF,'confirmed');setTab(tab,true);renderAll();saved()}
const betaCode=(k,n)=>n.socket||n.manual?k:'B-C'+k;const ncode=(side,k,n)=>side?betaCode(k,n):'O'+k;
function betaNode(code){if(typeof code!=='string'||code.length>40)return null;if(/^B-P-(?:0|[1-9]\d*)-(?:0|[1-9]\d*)$/.test(code)&&Object.hasOwn(manual,code))return manual[code];if(/^J\d+$/.test(code)&&Object.hasOwn(BETA,code)&&BETA[code].socket)return BETA[code];return /^B-C(?:0|[1-9]\d*)$/.test(code)&&Object.hasOwn(BETA,code.slice(3))&&!BETA[code.slice(3)].socket?BETA[code.slice(3)]:null}
function list(side){if(!side)return oldList;let out=betaList.concat(Object.entries(manual));let h=mode==='new'?newPick:selection[1];if(h?.n?.manual&&!manual[h.code])out.push([h.code,h.n]);if(mode==='edges')for(let e of edgePick)if(e?.n?.manual&&!out.some(([k])=>k===e.code))out.push([e.code,e.n]);return out}
function byOld(k){return entries.find(e=>e.old==='O'+k)}function byBeta(code){return entries.find(e=>e.beta===code)}function byNew(code){return newNodes.find(n=>n.beta===code)}
function manualPoint(code){let m=/^B-P-(0|[1-9]\d*)-(0|[1-9]\d*)$/.exec(code||'');if(!m)return null;let x=+m[1],y=+m[2];return x>=0&&x<2005&&y>=0&&y<2048?{x,y,manual:true}:null}
function pointFor(code){if(typeof code!=='string'||code.length>40)return null;return betaNode(code)||manualPoint(code)}
function ensurePoint(code){let p=pointFor(code);if(p?.manual)manual[code]=p;return p}
function state(){return {entries,manual,newNodes,conflicts,edgeRecords,author:$('author').value,lang}}
function saved(){if(new URLSearchParams(location.search).get('view')==='planner')return;try{localStorage.setItem(STORE,JSON.stringify(state()))}catch{}}
function snapshot(){history.push(JSON.stringify(state()));if(history.length>75)history.shift()}
function restore(s){entries=s.entries;manual=s.manual||{};newNodes=s.newNodes||[];conflicts=s.conflicts||[];edgeRecords=s.edgeRecords||[];edgePick=[null,null];$('author').value=s.author||'';selection=[null,null];reviewOld=null;newPick=null;setLanguage(s.lang||lang)}
function status(fr,en){$('status').textContent=en?t(fr,en):fr}
function setView(side,x,y,z){views[side]={x,y,z};if($('sync').checked)views[1-side]={x,y,z};requestDraw()}
function dims(c){let r=c.getBoundingClientRect(),d=devicePixelRatio||1,w=Math.round(r.width*d),h=Math.round(r.height*d);if(c.width!==w||c.height!==h){c.width=w;c.height=h}return {w,h,d,r}}
function point(side,e){let c=cv[side],r=c.getBoundingClientRect(),v=views[side];return {x:v.x+(e.clientX-r.left-r.width/2)/v.z,y:v.y+(e.clientY-r.top-r.height/2)/v.z}}
function findNear(side,p,force=false){if(force)return null;let v=views[side],best=null,dist=10/v.z;let known=side&&graphOnly()?graphCodes():null;for(let [k,n] of list(side)){if(known&&!graphCandidateVisible(ncode(side,k,n),n,known))continue;let dd=Math.hypot(p.x-n.x,p.y-n.y);if(dd<dist){dist=dd;best={k,n,code:ncode(side,k,n)}}}return best}
function requestDraw(){if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;draw(0);draw(1)})}}
// View-only controls: do not modify contribution data or browser storage.
Object.assign(I,{betaBackground:['Image de fond 1.0','1.0 background image'],graphRecorded:['Graphe seul : relevés uniquement','Graph only: recorded nodes only'],graphConfirmed:['Liens confirmés uniquement','Confirmed edges only']});
function graphOnly(){return !$('betaBackground').checked}
function graphCodes(){return new Set([...entries.filter(e=>e.beta).map(e=>e.beta),...newNodes.map(n=>n.beta),...Object.keys(nodeDetails),...edgeRecords.flatMap(e=>[e.a,e.b])])}
function graphCandidateVisible(code,n,known){return !$('graphRecorded').checked||n.socket||known.has(code)}
function graphViewChanged(){let only=graphOnly();$('graphRecorded').disabled=!only;$('bright').disabled=only;requestDraw()}
function draw(side){let c=cv[side],{w,h,d}=dims(c),v=views[side],g=c.getContext('2d'),z=v.z;g.clearRect(0,0,w,h);g.save();g.translate(w/2-v.x*z*d,h/2-v.y*z*d);g.scale(z*d,z*d);let xmin=v.x-w/(2*z*d)-15,xmax=v.x+w/(2*z*d)+15,ymin=v.y-h/(2*z*d)-15,ymax=v.y+h/(2*z*d)+15;
if(side){if(!graphOnly()&&image.complete&&image.naturalWidth){g.filter=`brightness(${$('bright').value}%)`;g.drawImage(image,0,0);g.filter='none'}}else{g.strokeStyle='#617080';g.lineWidth=1/z;for(let [a,b,x,y] of EDGES){let n=OLD[a],m=OLD[b];if(x===null&&((n.x<xmin&&m.x<xmin)||(n.x>xmax&&m.x>xmax)||(n.y<ymin&&m.y<ymin)||(n.y>ymax&&m.y>ymax)))continue;g.beginPath();if(x!==null){let a1=Math.atan2(n.y-y,n.x-x),a2=Math.atan2(m.y-y,m.x-x),delta=(a2-a1+Math.PI*3)%(Math.PI*2)-Math.PI;g.arc(x,y,Math.hypot(n.x-x,n.y-y),a1,a1+delta,delta<0)}else{g.moveTo(n.x,n.y);g.lineTo(m.x,m.y)}g.stroke()}}
if(side&&$('projected').checked&&!$('graphConfirmed').checked){let m=new Map(entries.filter(e=>e.confidence==='visuellement identique').map(e=>[e.old.slice(1),e]));g.strokeStyle='#c5a0e7a0';g.lineWidth=1.1/z;g.setLineDash([4/z,4/z]);for(let [a,b] of EDGES){let aa=m.get(String(a)),bb=m.get(String(b));if(!aa?.position||!bb?.position||edgeRecords.some(e=>edgeKey(e)===edgeKey({a:aa.beta,b:bb.beta})))continue;g.beginPath();g.moveTo(...aa.position);g.lineTo(...bb.position);g.stroke()}g.setLineDash([])}
if(side&&$('showEdges').checked)drawObservedEdges(g,z);
let replaced=new Set(entries.filter(e=>['replaced_by_socket','old_socket_repurposed','replaced_by_node'].includes(e.change)).map(e=>side?e.beta:e.old));let matches=new Set(entries.filter(e=>e.beta).map(e=>side?e.beta:e.old));let unsure=new Set(entries.filter(e=>e.confidence!=='visuellement identique').map(e=>side?e.beta:e.old));let novel=new Set(newNodes.map(n=>n.beta));let graph=!!side&&graphOnly(),known=graph?graphCodes():null;let mappedByBeta=graph?new Map(entries.filter(e=>e.beta).map(e=>[e.beta,e])):null;let newByBeta=graph?new Map(newNodes.map(e=>[e.beta,e])):null;
for(let [k,n] of list(side)){if(n.x<xmin||n.x>xmax||n.y<ymin||n.y>ymax)continue;let code=ncode(side,k,n),active=inspect[side]===code||selection[side]?.code===code||(side&&newPick?.code===code)||(side&&mode==='edges'&&edgePick.some(h=>h?.code===code))||(reviewOld&&reviewTargetCode(side)===code),hot=hover[side]?.code===code,done=matches.has(code),uncertain=unsure.has(code),isNew=side&&novel.has(code),r=side?(n.socket?5:3):n.type==='notable'?5:n.type==='keystone'?7:n.type==='jewel'?5:2.8;
if(!side){g.beginPath();g.arc(n.x,n.y,r,0,Math.PI*2);g.fillStyle='#18212c';g.fill();let s=SPRITES[n.sprite];if(s&&atlas.complete&&atlas.naturalWidth&&n.type!=='jewel'&&z>.65){g.save();g.beginPath();g.arc(n.x,n.y,r,0,Math.PI*2);g.clip();g.drawImage(atlas,...s,n.x-r,n.y-r,2*r,2*r);g.restore()}else{g.fillStyle=n.type==='jewel'?'#231c13':n.type==='notable'?'#65868f':'#89929c';g.fill()}g.beginPath();g.arc(n.x,n.y,r,0,Math.PI*2);g.strokeStyle=n.type==='jewel'?'#e5bd72':'#778797';g.lineWidth=(n.type==='jewel'?1.1:.6)/Math.max(1,z*.45);g.stroke()}
if(graph){if(!graphCandidateVisible(code,n,known)&&!active)continue;let m=mappedByBeta.get(code),d=nodeDetails[code],nn=newByBeta.get(code);let kind=(d?.kind&&d.kind!=='unknown'?d.kind:nn?.kind&&nn.kind!=='unknown'?nn.kind:n.socket||m?.change==='replaced_by_socket'?'jewel':m&&['visual_match','moved'].includes(m.change)?OLD[m.old.slice(1)]?.type:'unknown');r=kind==='keystone'?7:kind==='notable'||kind==='jewel'?5:kind==='class_start'?6:3;g.beginPath();g.arc(n.x,n.y,Math.max(r,2.4/z),0,Math.PI*2);g.fillStyle=kind==='jewel'?'#452634':kind==='keystone'?'#4c3a65':known.has(code)?'#304a59':'#1d2834';g.fill();}else{if(side&&!$('show').checked&&!active&&!hot&&!done&&!isNew)continue;if($('only').checked&&done&&!active&&!hot)continue;}
if(side||active||hot||done||uncertain){g.beginPath();g.arc(n.x,n.y,active||hot?Math.max(r+2,6/z):done||isNew?Math.max(r+1,4/z):r,0,Math.PI*2);g.strokeStyle=active?'#ffdb75':hot?'#fff':isNew?'#6ccbf4':replaced.has(code)?'#d293f2':done&&!uncertain?'#70d6bc':uncertain?'#f5b46b':n.socket?'#f17c83':n.manual?'#b5a0d1':'#70b7e4';g.lineWidth=(active||hot?2.5:done||isNew?2:1)/z;g.stroke()}
if(active||hot||($('labels').checked&&z>3.8)){g.font=`${11/z}px system-ui`;let ww=g.measureText(code).width;g.fillStyle='#111723ee';g.fillRect(n.x+5/z,n.y-16/z,ww+6/z,15/z);g.fillStyle=active?'#ffdb75':side?'#f1bc8a':'#b3ebdf';g.fillText(code,n.x+8/z,n.y-5/z)}}g.restore()}
function showTip(side,h,e){let tip=$('tip');if(!h){tip.style.display='none';if(side){let p=point(side,e);$('hover1').textContent='B-P-'+Math.round(p.x)+'-'+Math.round(p.y)+' · '+t('Maj + clic pour placer un repère','Shift+click to place a marker')}else $('hover0').textContent=t('Survol : code, nom et statistiques historiques','Hover: code, name and historical stats');return}let n=h.n,code=h.code,associated=side?byBeta(code):byOld(h.k),nn=side?byNew(code):null;tip.replaceChildren();let b=document.createElement('b');b.textContent=code+' · '+(side?(nn?nn.name||fmt(FAMILIES,nn.family):n.socket?'Jewel Socket':t('Repère candidat','Candidate marker')):n.name);tip.append(b);let text=document.createElement('div');text.textContent=(side?`${n.x.toFixed(1)}, ${n.y.toFixed(1)}\n`+t('Identité et valeurs non officielles','Identity and values not official')+(nn?'\n'+fmt(KINDS,nn.kind)+' · '+fmt(FAMILIES,nn.family)+' · '+fmt(NCONF,nn.confidence)+'\n'+nn.note:''):n.stats.map(clean).join('\n'))+(associated?'\n'+t('Associé : ','Matched: ')+(side?associated.old:associated.beta||'—')+' · '+associated.confidence:'');tip.append(text);tip.style.display='block';tip.style.left=Math.max(6,Math.min(e.clientX+14,innerWidth-tip.offsetWidth-8))+'px';tip.style.top=Math.max(6,Math.min(e.clientY+14,innerHeight-tip.offsetHeight-8))+'px';$('hover'+side).textContent=b.textContent;}
function switchMode(m){mode=m;edgePick=[null,null];selection=[null,null];reviewOld=null;newPick=null;renderAll();status(m==='new'?t('Sélectionne un passif visible sur la carte bêta.','Select a visible node on the beta map.'):m==='review'?t('Clique sur « Voir le suivant ».','Click Next.'):t('Clique sur un passif de chaque carte.','Click a node on each map.'))}
function selectNode(side,h){lastSide=side;if(mode==='edges'){if(side)pickEdge(h);else status('Utilise la carte 1.0.','Use the 1.0 map.');return;}if(mode==='new'){if(!side){status('Utilise la carte bêta.','Use the beta map.');return}pickNewNode(h);return}if(mode==='review')switchMode('match');selection[side]=h;renderSelection();requestDraw();if($('auto').checked&&selection.every(Boolean))record(false)}
function renderSelection(){$('pickOld').textContent=selection[0]?selection[0].code+' · '+selection[0].n.name:'—';$('pickNew').textContent=selection[1]?selection[1].code:'—';$('match').disabled=!selection.every(Boolean);$('unknown').disabled=!selection[0];$('newCode').textContent=newPick?.code||'—';$('saveNew').disabled=!newPick;renderEdgeSelection();}
function detectChange(a,b){return b.n.socket&&a.n.type!=='jewel'?'replaced_by_socket':a.n.type==='jewel'&&!b.n.socket?'old_socket_repurposed':'visual_match'}
function provenance(){return $('author').value.trim()||null}
function nearOther(p,except){if(!p)return null;for(let a of [...entries.filter(e=>e.beta),...newNodes]){if(a.beta===except)continue;let q=pointFor(a.beta);if(q&&Math.hypot(q.x-p.x,q.y-p.y)<=4)return a.beta}return null}
function record(missing){let a=selection[0],b=selection[1];if(!a||(!missing&&!b))return;let existing=byOld(a.k),other=missing?null:byBeta(b.code);if(other&&other.old!==a.code){status('Repère déjà associé à '+other.old+'.','Marker already matched to '+other.old+'.');return}if(!missing&&byNew(b.code)){status('Ce repère est déclaré nouveau. Retire cette fiche avant de l’associer.','This marker is declared new. Remove that record before matching.');return}if(existing?.beta&&existing.beta!==(missing?null:b.code)&&!confirm(t('Remplacer le rapprochement existant ?','Replace the existing match?')))return;let change=missing?'not_found':$('changeType').value==='auto'?detectChange(a,b):$('changeType').value;if(!missing&&change==='replaced_by_socket'&&!b.n.socket&&!confirm(t('Ce repère n’est pas un socket annoté. Enregistrer comme socket présumé ?','This marker is not an annotated socket. Record as suspected socket?')))return;let near=missing?null:nearOther(b.n,b.code);if(near&&!confirm(t('Un autre relevé est à moins de 4 px : ','Another record is within 4 px: ')+near+t('. Continuer ?','. Continue?')))return;snapshot();entries=entries.filter(e=>e.old!==a.code);if(!missing)ensurePoint(b.code);entries.push({old:a.code,oldName:a.n.name,beta:missing?null:b.code,position:missing?null:[b.n.x,b.n.y],confidence:missing?'introuvable':$('confidence').value,note:$('note').value.trim(),change,contributor:provenance()});selection=[null,null];$('note').value='';$('changeType').value='auto';saved();renderAll();status(t('Enregistré : ','Saved: ')+a.code+' = '+(missing?'—':b.code))}
function pickNewNode(h){newPick=h;let n=byNew(h.code);$('kind').value=n?.kind||(h.n.socket?'jewel':'unknown');$('family').value=n?.family||(h.n.socket?'jewel':'unknown');$('newConfidence').value=n?.confidence||'incertain';$('nodeName').value=n?.name||'';$('newNote').value=n?.note||'';renderSelection();requestDraw()}
function saveNew(){if(!newPick)return;let b=newPick;if(byBeta(b.code)){status('Ce repère est déjà rapproché. Utilise un remplacement ou retire la correspondance.','This marker is already matched. Use replacement or remove the match.');return}let near=nearOther(b.n,b.code);if(near&&!confirm(t('Un autre relevé est à moins de 4 px : ','Another record is within 4 px: ')+near+t('. Continuer ?','. Continue?')))return;if($('newConfidence').value==='tooltip'&&!$('newNote').value.trim()){status('Ajoute le texte du tooltip ou sa source.','Add tooltip text or its source.');return}snapshot();ensurePoint(b.code);newNodes=newNodes.filter(n=>n.beta!==b.code);newNodes.push({beta:b.code,position:[b.n.x,b.n.y],kind:$('kind').value,family:$('family').value,confidence:$('newConfidence').value,name:$('nodeName').value.trim(),note:$('newNote').value.trim(),contributor:provenance(),change:'suspected_new_node'});newPick=null;saved();renderAll();status(t('Nouveau passif enregistré : ','New node candidate saved: ')+b.code)}
function focusOld(k,select=false){let n=OLD[k];if(!n)return;setView(0,n.x,n.y,4);if(select){selection[0]={k,n,code:'O'+k};selection[1]=null;renderSelection();requestDraw()}$('search').value='O'+k}
function focusBeta(code){let n=pointFor(code);if(!n)return;setView(1,n.x,n.y,4);$('search').value=code;return {k:code,n,code}}
function needsReview(e){return !!e?.beta&&['incertain','probable'].includes(e.confidence)}function reviewItems(){return entries.filter(needsReview)}function reviewEntry(){return entries.find(e=>e.old===reviewOld&&needsReview(e))}function reviewTargetCode(side){let e=reviewEntry();return e?(side?e.beta:e.old):null}
function focusReview(code){let e=entries.find(x=>x.old===code&&needsReview(x));if(!e)return;mode='review';reviewOld=code;selection=[null,null];newPick=null;let n=OLD[e.old.slice(1)],b=pointFor(e.beta);if(!b)return;views=[{x:n.x,y:n.y,z:5.5},{x:b.x,y:b.y,z:5.5}];$('sync').checked=false;renderAll();status(t('Contrôle : ','Review: ')+e.old+' ↔ '+e.beta)}
function advanceReview(after){let all=reviewItems();if(!all.length){reviewOld=null;renderAll();status('Plus de rapprochements à vérifier.','No matches left to review.');return}let i=all.findIndex(e=>e.old===after);focusReview(all[(i+1)%all.length].old)}
function decideReview(yes){let e=reviewEntry();if(!e)return;let all=reviewItems(),idx=all.indexOf(e),next=all[idx+1]||all[0];snapshot();let old=e.old;if(yes){e.confidence='visuellement identique';e.review='confirmed_visual';}else{e.rejectedBeta=e.beta;e.rejectedPosition=e.position;e.beta=null;e.position=null;e.confidence='refusé';e.change='rejected_match';e.review='rejected';}if(provenance())e.reviewer=provenance();reviewOld=null;selection=[null,null];saved();renderAll();if(next?.old!==old&&needsReview(entries.find(x=>x.old===next?.old)))focusReview(next.old);else if(reviewItems().length)focusReview(reviewItems()[0].old);status(t(yes?'Confirmé : ':'Refusé : ',yes?'Confirmed: ':'Rejected: ')+old)}
function renderReview(){let e=reviewEntry();$('reviewCount').textContent=reviewItems().length+' '+t('à vérifier','to review');$('reviewTitle').textContent=e?e.old+' · '+e.oldName+' ↔ '+e.beta:t('Aucun rapprochement sélectionné','No match selected');$('reviewDetails').textContent=e?fmt(CONF,e.confidence)+' · '+fmt(CHANGES,e.change)+(e.note?' · '+e.note:''):tr('help3');for(let id of ['reviewYes','reviewNo','reviewSkip'])$(id).disabled=!e;$('reviewStart').disabled=!reviewItems().length}
function renderMetrics(){let metrics=[['matched',entries.filter(e=>e.beta&&e.confidence==='visuellement identique'&&['visual_match','moved'].includes(e.change)).length,t('identités visuelles','visual matches')],['review',reviewItems().length,t('à vérifier','to review')],['replace',entries.filter(e=>['replaced_by_socket','old_socket_repurposed','replaced_by_node'].includes(e.change)).length,t('remplacements','replacements')],['new',newNodes.length,t('nouveaux candidats','new candidates')],['conflict',conflicts.length,t('conflits','conflicts')],['edges',edgeRecords.filter(e=>e.status==='confirmed').length,t('liens visuels confirmés','visually confirmed edges')],['delta',delta().matches.length+delta().newNodes.length+edgeRecords.length,t('modifications depuis la base','changes from baseline')]];$('metrics').replaceChildren(...metrics.map(([,v,s])=>{let d=document.createElement('span');d.className='metric';let b=document.createElement('b');b.textContent=v.toLocaleString(lang);d.append(b,document.createTextNode(s));return d}));$('oldCount').textContent=oldList.length.toLocaleString(lang)+' · '+EDGES.length.toLocaleString(lang)+' '+t('liens','links');$('betaCount').textContent=(betaList.length+Object.keys(manual).length).toLocaleString(lang)+' '+t('repères','markers')}
function cell(tr,text){let d=document.createElement('td');d.textContent=text??'';tr.append(d);return d}function button(s,fn){let b=document.createElement('button');b.textContent=s;b.onclick=fn;return b}
function setTab(value,keep=false){tab=value;if(!keep)page=0;let opts=tab==='matches'?[['all','Tous','All'],['review','À vérifier','To review'],['replacement','Remplacements','Replacements'],['refused','Refusés / introuvables','Rejected / not found'],['changed','Mes modifications','My changes']]:tab==='new'?[['all','Toutes familles','All families'],...FAMILIES]:tab==='pending'?[['all','Tous non rapprochés','All unmatched'],['notable','Notables','Notables'],['keystone','Keystones','Keystones'],['jewel','Anciens sockets','Old sockets'],['beta','Repères bêta non associés','Unmatched beta markers']]:[['all','Tous','All']];options('listFilter',opts,'all');renderTable()}
function tableHeader(vals){let row=document.createElement('tr');for(let a of vals){let th=document.createElement('th');th.textContent=a;row.append(th)}$('thead').replaceChildren(row)}
function renderTable(){let f=$('listFilter').value||'all',q=$('filter').value.trim().toLowerCase(),data=[],header=[];const T=(a,b)=>t(a,b);$('listBox').hidden=tab==='text';$('paging').hidden=tab==='text';$('textBox').hidden=tab!=='text';for(let [id,v] of [['tabMatches','matches'],['tabNew','new'],['tabPending','pending'],['tabConflicts','conflicts'],['tabEdges','edges'],['tabText','text']])$(id).classList.toggle('active',tab===v);if(tab==='text'){renderOutput();return}
if(tab==='matches'){header=[T('Ancien','Old'),T('Bêta','Beta'),T('Confiance / changement','Confidence / change'),T('Actions','Actions')];data=entries.filter(e=>f==='all'||f==='review'&&needsReview(e)||f==='replacement'&&e.change.includes('replaced')||f==='refused'&&!e.beta||f==='changed'&&isChanged(e)).map(e=>({key:[e.old,e.oldName,e.beta,e.note,e.confidence,e.change].join(' '),draw:row=>{let a=cell(row,'');a.append(button(e.old,()=>focusOld(e.old.slice(1))),document.createTextNode(' '+e.oldName));let b=cell(row,'');if(e.beta)b.append(button(e.beta,()=>focusBeta(e.beta)));else b.textContent=e.confidence;cell(row,fmt(CONF,e.confidence)+' · '+fmt(CHANGES,e.change)+(e.note?' · '+e.note:''));let c=cell(row,'');if(needsReview(e))c.append(button(T('Vérifier','Review'),()=>focusReview(e.old)));c.append(button(T('Modifier','Edit'),()=>editMatch(e)),button(T('Refuser','Reject'),()=>rejectRecord(e)))}}))}
else if(tab==='new'){header=[T('Repère','Marker'),T('Type / famille','Kind / family'),T('Confiance / indices','Confidence / evidence'),T('Actions','Actions')];data=newNodes.filter(n=>f==='all'||n.family===f).map(n=>({key:Object.values(n).join(' '),draw:row=>{cell(row,'').append(button(n.beta,()=>focusBeta(n.beta)));cell(row,fmt(KINDS,n.kind)+' · '+fmt(FAMILIES,n.family)+(n.name?' · '+n.name:''));cell(row,fmt(NCONF,n.confidence)+(n.note?' · '+n.note:''));cell(row,'').append(button(T('Modifier','Edit'),()=>{switchMode('new');pickNewNode(focusBeta(n.beta))}),button(T('Retirer','Remove'),()=>{snapshot();newNodes=newNodes.filter(x=>x.beta!==n.beta);saved();renderAll()}))}}))}
else if(tab==='edges'){header=[T('Extrémité A','Endpoint A'),T('Extrémité B','Endpoint B'),T('Observation','Observation'),T('Actions','Actions')];data=edgeRecords.map(e=>({key:[e.a,e.b,e.status,e.note].join(' '),draw:row=>{cell(row,'').append(button(e.a,()=>focusBeta(e.a)));cell(row,'').append(button(e.b,()=>focusBeta(e.b)));cell(row,fmt(ECONF,e.status)+(e.note?' · '+e.note:''));cell(row,'').append(button(T('Modifier','Edit'),()=>editEdge(e)),button(T('Retirer','Remove'),()=>removeEdge(e)))}}))}
else if(tab==='pending'&&f==='beta'){header=[T('Repère bêta','Beta marker'),T('Nature','Kind'),T('Coordonnées','Coordinates'),T('Actions','Actions')];data=list(1).filter(([k,n])=>!byBeta(betaCode(k,n))&&!byNew(betaCode(k,n))).map(([k,n])=>{let code=betaCode(k,n);return {key:code+' '+(n.socket?'socket':'candidate'),draw:row=>{cell(row,code);cell(row,n.socket?'Jewel Socket':T('Candidat non identifié','Unidentified candidate'));cell(row,n.x.toFixed(1)+', '+n.y.toFixed(1));cell(row,'').append(button(T('Localiser','Locate'),()=>focusBeta(code)),button(T('Classer comme nouveau','Classify as new'),()=>{switchMode('new');pickNewNode(focusBeta(code))}))}}})}
else if(tab==='pending'){header=[T('Ancien','Old'),T('Passif','Node'),T('Type','Kind'),T('Actions','Actions')];let done=new Set(entries.filter(e=>e.beta).map(e=>e.old));data=oldList.filter(([k,n])=>!done.has('O'+k)&&(f==='all'||n.type===f)).map(([k,n])=>({key:'O'+k+' '+n.name+' '+n.type,draw:row=>{cell(row,'O'+k);cell(row,n.name);cell(row,n.type);cell(row,'').append(button(T('Localiser','Locate'),()=>{switchMode('match');focusOld(k,true)}))}}))}
else{header=[T('Relevé local','Local record'),T('Import proposé','Incoming proposal'),T('Motif','Reason'),T('Actions','Actions')];data=conflicts.map((c,i)=>({key:JSON.stringify(c),draw:row=>{let local=c.kind==='edge'?edgeRecords.find(e=>edgeKey(e)===edgeKey(c.incoming)):c.kind==='match'?entries.find(e=>e.old===c.incoming.old)||byBeta(c.incoming.beta)||byNew(c.incoming.beta):byNew(c.incoming.beta)||byBeta(c.incoming.beta);let display=e=>e?[e.old,e.beta,e.a,e.b,e.status,e.kind,e.family,e.confidence,e.change,e.note].filter(Boolean).join(' · '):'—';cell(row,display(local));let inc=cell(row,display(c.incoming));if(c.incoming.beta)inc.append(document.createTextNode(' '),button(T('Localiser','Locate'),()=>focusBeta(c.incoming.beta)));cell(row,c.reason);cell(row,'').append(button(T('Garder local','Keep local'),()=>resolveConflict(i,false)),button(T('Accepter import','Accept incoming'),()=>resolveConflict(i,true)))}}))}
if(q)data=data.filter(d=>d.key.toLowerCase().includes(q));page=Math.max(0,Math.min(page,Math.max(0,Math.ceil(data.length/PAGE)-1)));tableHeader(header);let body=$('tbody');body.replaceChildren();for(let d of data.slice(page*PAGE,(page+1)*PAGE)){let row=document.createElement('tr');d.draw(row);body.append(row)}if(!data.length){let row=document.createElement('tr');cell(row,T('Aucun résultat.','No results.')).colSpan=header.length;body.append(row)}$('listCount').textContent=data.length?`${page*PAGE+1}–${Math.min((page+1)*PAGE,data.length)} / ${data.length}`:'0';$('prevPage').disabled=page===0;$('nextPage').disabled=(page+1)*PAGE>=data.length}
function renderAll(){for(let [v,p,b] of [['match','matchPanel','modeMatch'],['new','newPanel','modeNew'],['review','reviewPanel','modeReview'],['edges','edgePanel','modeEdges']]){$(p).hidden=mode!==v;$(b).classList.toggle('active',mode===v)}renderSelection();renderReview();renderMetrics();renderTable();$('undo').disabled=!history.length;requestDraw()}
function editMatch(e){switchMode('match');let a=OLD[e.old.slice(1)];selection[0]={k:e.old.slice(1),n:a,code:e.old};if(e.beta){let n=pointFor(e.beta);selection[1]={k:e.beta,n,code:e.beta};$('sync').checked=false;views=[{x:a.x,y:a.y,z:5},{x:n.x,y:n.y,z:5}]}else focusOld(e.old.slice(1),true);$('changeType').value=CHANGES.some(x=>x[0]===e.change)?e.change:'auto';$('confidence').value=CONF.some(x=>x[0]===e.confidence)?e.confidence:'incertain';$('note').value=e.note||'';renderSelection();requestDraw()}
function rejectRecord(e){snapshot();if(e.beta){e.rejectedBeta=e.beta;e.rejectedPosition=e.position}e.beta=null;e.position=null;e.confidence='refusé';e.change='rejected_match';if(provenance())e.reviewer=provenance();saved();renderAll()}
function search(){let q=$('search').value.trim(),k=q.replace(/^O/i,'');if(/^\d+$/.test(k)&&Object.hasOwn(OLD,k)){focusOld(k,false);return}if(pointFor(q)){focusBeta(q);return}let m=oldList.find(([k,n])=>n.name.toLowerCase()===q.toLowerCase())||oldList.find(([k,n])=>n.name.toLowerCase().includes(q.toLowerCase()));if(q&&m){focusOld(m[0],false);return}status('Aucun résultat.','No result.')}
const baseline=new Map(INITIAL_MATCHES.map(e=>[e.old,e]));
const signature=e=>JSON.stringify([e.old,e.beta??null,e.confidence,e.change,e.note||'',e.rejectedBeta||null]);
function isChanged(e){return !baseline.has(e.old)||signature(e)!==signature(baseline.get(e.old))}
function delta(){return {matches:entries.filter(isChanged),newNodes:newNodes.slice(),edges:edgeRecords.slice()}}
function packet(all){let d=all?{matches:entries,newNodes,edges:edgeRecords}:delta();return {schema:'poe2-tree-community-v6',baseline:BASE_ID,scope:all?'full':'contribution',contributor:provenance(),...d, ...(all?{conflicts}:{}),note:'Visual observations only. Beta codes and projected connections are not official. Edge records are undirected; absent is a negative observation, not a traversable edge.'}}
function exportJSON(all){let data=packet(all),a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.href=u;a.download='PoE2_Tree_'+(all?'full':'contribution')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1200);status(t('Export terminé : ','Exported: ')+data.matches.length+' '+t('rapprochements','matches')+' · '+data.newNodes.length+' '+t('nouveaux candidats','new candidates')+' · '+data.edges.length+' '+t('liaisons','edges'))}
function renderOutput(){let d=$('deltaOnly').checked?delta():{matches:entries,newNodes,edges:edgeRecords};$('output').value=[...d.matches.map(e=>`${e.old} = ${e.beta||'—'} (${e.confidence}; ${e.change})${e.note?' : '+e.note:''}`),...d.newNodes.map(n=>`NEW ${n.beta} | ${n.kind} | ${n.family} | ${n.confidence}${n.name?' | '+n.name:''}${n.note?' | '+n.note:''}`),...d.edges.map(e=>`EDGE ${e.a} <-> ${e.b} | ${e.status}${e.note?' | '+e.note:''}`)].join('\n')}
function normalizeMatch(e,source){if(!e||typeof e.old!=='string'||!/^O\d+$/.test(e.old)||!OLD[e.old.slice(1)])throw Error('Invalid old ID: '+String(e?.old));let b=e.beta??null,p=b?pointFor(b):null;if(b!==null&&!p)throw Error('Invalid beta ID: '+String(b));let cf=['visuellement identique','probable','incertain','introuvable','refusé'].includes(e.confidence)?e.confidence:'incertain';let ch=[...CHANGES.map(x=>x[0]).filter(x=>x!=='auto'),'not_found','rejected_match'].includes(e.change)?e.change:!b?'not_found':p.socket&&OLD[e.old.slice(1)].type!=='jewel'?'replaced_by_socket':'visual_match';if(!b){if(!['introuvable','refusé'].includes(cf))cf='introuvable';ch=cf==='refusé'?'rejected_match':'not_found'}else if(['introuvable','refusé'].includes(cf))cf='incertain';return {old:e.old,oldName:OLD[e.old.slice(1)].name,beta:b,position:p?[p.x,p.y]:null,confidence:cf,note:String(e.note||'').slice(0,1800),change:ch,contributor:String(e.contributor||source||'').slice(0,60)||null,...(typeof e.reviewer==='string'?{reviewer:e.reviewer.slice(0,60)}:{}),...(typeof e.review==='string'?{review:e.review.slice(0,60)}:{}),...(pointFor(e.rejectedBeta)?{rejectedBeta:e.rejectedBeta,rejectedPosition:[pointFor(e.rejectedBeta).x,pointFor(e.rejectedBeta).y]}:{})}}
function normalizeNew(n,source){let p=pointFor(n?.beta);if(!p)throw Error('Invalid new marker');return {beta:n.beta,position:[p.x,p.y],kind:KINDS.some(x=>x[0]===n.kind)?n.kind:'unknown',family:FAMILIES.some(x=>x[0]===n.family)?n.family:'unknown',confidence:NCONF.some(x=>x[0]===n.confidence)?n.confidence:'incertain',name:String(n.name||'').slice(0,120),note:String(n.note||'').slice(0,1800),contributor:String(n.contributor||source||'').slice(0,60)||null,change:'suspected_new_node'}}
const nsig=n=>JSON.stringify([n.beta,n.kind,n.family,n.confidence,n.name||'',n.note||'']);
function conflictReason(kind,e){if(kind==='edge'){let local=edgeRecords.find(x=>edgeKey(x)===edgeKey(e));return local&&local.status!==e.status?'Conflicting edge observation':null}if(kind==='match'){let same=entries.find(a=>a.old===e.old),other=e.beta&&entries.find(a=>a.beta===e.beta&&a.old!==e.old);if(other)return 'Beta marker already assigned to '+other.old;if(e.beta&&byNew(e.beta))return 'Marker already declared new';if(same&&signature(same)!==signature(e))return 'Different observation for '+e.old;if(e.beta&&nearOther(pointFor(e.beta),e.beta))return 'Nearby record within 4 px';}else{let same=byNew(e.beta);if(byBeta(e.beta))return 'Marker already matched to '+byBeta(e.beta).old;if(same&&nsig(same)!==nsig(e))return 'Different classification for '+e.beta;if(nearOther(pointFor(e.beta),e.beta))return 'Nearby record within 4 px'}return null}
function applyIncoming(kind,e,force=false){if(kind==='edge'){ensurePoint(e.a);ensurePoint(e.b);let local=edgeRecords.find(x=>edgeKey(x)===edgeKey(e));if(local&&!force){if(local.status===e.status){local.evidence=mergeEvidence(local,e)}return}edgeRecords=edgeRecords.filter(x=>edgeKey(x)!==edgeKey(e));edgeRecords.push(e);return}if(kind==='match'){let other=e.beta&&entries.find(a=>a.beta===e.beta&&a.old!==e.old);if(other){if(!force)return;other.rejectedBeta=other.beta;other.rejectedPosition=other.position;other.beta=null;other.position=null;other.confidence='refusé';other.change='rejected_match'}if(e.beta){ensurePoint(e.beta);if(force)newNodes=newNodes.filter(n=>n.beta!==e.beta)}entries=entries.filter(a=>a.old!==e.old);entries.push(e)}else{ensurePoint(e.beta);let other=byBeta(e.beta);if(other&&force){other.rejectedBeta=other.beta;other.rejectedPosition=other.position;other.beta=null;other.position=null;other.confidence='refusé';other.change='rejected_match'}newNodes=newNodes.filter(n=>n.beta!==e.beta);newNodes.push(e)}}
function importPacket(raw){let legacy=Array.isArray(raw),obj=legacy?{matches:raw,newNodes:[]}:raw;if(!obj||!Array.isArray(obj.matches)||(!legacy&&!['poe2-tree-community-v5','poe2-tree-community-v6'].includes(obj.schema)))throw Error('Unsupported JSON format');if(!legacy&&obj.baseline!==BASE_ID)throw Error('Different atlas baseline / coordinate system');if(obj.newNodes&&!Array.isArray(obj.newNodes))throw Error('Invalid newNodes list');if(obj.edges&&!Array.isArray(obj.edges))throw Error('Invalid edges list');let records=[...obj.matches.map(e=>['match',normalizeMatch(e,obj.contributor)]),...(obj.newNodes||[]).map(e=>['new',normalizeNew(e,obj.contributor)]),...(obj.edges||[]).map(e=>['edge',normalizeEdge(e,obj.contributor)])];let added=0,same=0,clash=0;snapshot();for(let [kind,e] of records){let local=kind==='edge'?edgeRecords.find(x=>edgeKey(x)===edgeKey(e)):kind==='match'?entries.find(x=>x.old===e.old):byNew(e.beta),equal=local&&(kind==='edge'?local.status===e.status:kind==='match'?signature(local)===signature(e):nsig(local)===nsig(e));if(equal){if(kind==='edge')local.evidence=mergeEvidence(local,e);same++;continue}let reason=conflictReason(kind,e);if(reason){if(!conflicts.some(c=>c.kind===kind&&JSON.stringify(c.incoming)===JSON.stringify(e)))conflicts.push({kind,incoming:e,reason});clash++;continue}applyIncoming(kind,e);added++}if(!legacy&&obj.scope==='full'&&Array.isArray(obj.conflicts)){for(let c of obj.conflicts){try{let kind=c.kind==='edge'?'edge':c.kind==='new'?'new':'match',incoming=kind==='edge'?normalizeEdge(c.incoming,obj.contributor):kind==='new'?normalizeNew(c.incoming,obj.contributor):normalizeMatch(c.incoming,obj.contributor);if(!conflicts.some(x=>x.kind===kind&&JSON.stringify(x.incoming)===JSON.stringify(incoming)))conflicts.push({kind,incoming,reason:String(c.reason||'Imported unresolved conflict').slice(0,200)})}catch{}}}saved();renderAll();status(`${added} ${t('ajoutés','added')} · ${same} ${t('identiques','identical')} · ${clash} ${t('conflits','conflicts')}`);return {added,same,clash}}
function resolveConflict(i,accept){let c=conflicts[i];if(!c)return;if(accept&&!confirm(c.kind==='edge'?t('Retenir cette observation de liaison ?','Use this edge observation?'):t('Appliquer cette proposition ? Les rapprochements incompatibles seront marqués refusés.','Apply this proposal? Incompatible matches will be marked rejected.')))return;snapshot();if(accept)applyIncoming(c.kind,c.incoming,true);conflicts.splice(i,1);saved();renderAll();status(t('Conflit traité.','Conflict resolved.'))}
for(let side=0;side<2;side++){let c=cv[side];c.addEventListener('wheel',e=>{e.preventDefault();let v=views[side],p=point(side,e),r=c.getBoundingClientRect(),z=Math.min(18,Math.max(.18,v.z*Math.exp(-e.deltaY*.0018)));setView(side,p.x-(e.clientX-r.left-r.width/2)/z,p.y-(e.clientY-r.top-r.height/2)/z,z)},{passive:false});c.onpointerdown=e=>{if(e.button!==0)return;lastSide=side;drag={side,x:e.clientX,y:e.clientY,v:{...views[side]},moved:false};c.setPointerCapture(e.pointerId);$('tip').style.display='none'};c.onpointermove=e=>{if(drag&&drag.side===side){let dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>4)drag.moved=true;if(drag.moved)setView(side,drag.v.x-dx/drag.v.z,drag.v.y-dy/drag.v.z,drag.v.z);return}hover[side]=findNear(side,point(side,e));showTip(side,hover[side],e);requestDraw()};c.onpointerleave=()=>{hover[side]=null;$('tip').style.display='none';requestDraw()};c.onpointercancel=()=>drag=null;c.onpointerup=e=>{if(!drag||drag.side!==side)return;let moved=drag.moved||Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>4;drag=null;if(moved)return;let p=point(side,e),h=findNear(side,p,side&&e.shiftKey);if(!h&&side){if(p.x<0||p.y<0||p.x>=2005||p.y>=2048)return;let k='B-P-'+Math.round(p.x)+'-'+Math.round(p.y),n=manualPoint(k);if(!n)return;h={k,n,code:k}}if(h)selectNode(side,h)}}
$('modeEdges').onclick=()=>{switchMode('edges');setTab('edges');status('Clique sur deux nodes adjacents dans la carte 1.0.','Click two adjacent nodes on the 1.0 map.')};$('edgeSave').onclick=saveEdge;$('edgeClear').onclick=()=>{edgePick=[null,null];renderSelection();requestDraw()};$('exportGraph').onclick=exportGraph;
$('modeMatch').onclick=()=>switchMode('match');$('modeNew').onclick=()=>{switchMode('new');setTab('new')};$('modeReview').onclick=()=>{switchMode('review');setTab('matches');$('listFilter').value='review';renderTable();advanceReview(null)};
$('match').onclick=()=>record(false);$('unknown').onclick=()=>record(true);$('clear').onclick=()=>{selection=[null,null];renderSelection();requestDraw()};$('clearNew').onclick=()=>{newPick=null;renderSelection();requestDraw()};$('saveNew').onclick=saveNew;$('reviewStart').onclick=()=>advanceReview(reviewOld);$('reviewYes').onclick=()=>decideReview(true);$('reviewNo').onclick=()=>decideReview(false);$('reviewSkip').onclick=()=>advanceReview(reviewOld);
$('undo').onclick=()=>{if(history.length){restore(JSON.parse(history.pop()));status(t('Dernière action annulée.','Last action undone.'))}};// Approximate regional camera presets, not official class-start coordinates.
const classPresets={witch:[982,555],sorceress:[982,555],monk:[1380,820],shadow:[1380,820],ranger:[1380,1250],huntress:[1380,1250],mercenary:[982,1480],duelist:[982,1480],warrior:[585,1250],druid:[585,820]};
Object.assign(I,{classArea:['Zone de classe…','Class area…'],classWitch:['Sorcière','Witch'],classSorceress:['Magicienne','Sorceress'],classMonk:['Moine','Monk'],classShadow:['Ombre (zone présumée)','Shadow (preview region)'],classRanger:['Rôdeuse','Ranger'],classHuntress:['Chasseresse','Huntress'],classMercenary:['Mercenaire','Mercenary'],classDuelist:['Duelliste (zone présumée)','Duelist (preview region)'],classWarrior:['Guerrier','Warrior'],classDruid:['Druide','Druid']});
Object.assign(DE_UI,{classArea:'Klassenbereich…',classWitch:'Hexe',classSorceress:'Zauberin',classMonk:'Mönch',classShadow:'Schatten (Vorschaubereich)',classRanger:'Waldläuferin',classHuntress:'Jägerin',classMercenary:'Söldner',classDuelist:'Duellant (Vorschaubereich)',classWarrior:'Krieger',classDruid:'Druide'});
$('classArea').onchange=()=>{const p=classPresets[$('classArea').value];if(!p)return;views=[{x:p[0],y:p[1],z:2},{x:p[0],y:p[1],z:2}];$('classArea').value='';requestDraw()};$('all').onclick=()=>{let z=Math.min(...cv.map(c=>Math.min(c.clientWidth/2030,c.clientHeight/2070)));views=[{x:1002,y:1024,z},{x:1002,y:1024,z}];requestDraw()};for(let [id,f] of [['plus',1.4],['minus',1/1.4]])$(id).onclick=()=>{let v=views[lastSide];setView(lastSide,v.x,v.y,Math.max(.18,Math.min(18,v.z*f)))};for(let id of ['show','labels','only','bright','projected','showEdges','graphRecorded','graphConfirmed'])$(id).oninput=requestDraw;$('betaBackground').oninput=graphViewChanged;graphViewChanged();$('sync').onchange=()=>{if($('sync').checked){views[1-lastSide]={...views[lastSide]};requestDraw()}};$('find').onclick=search;$('search').onkeydown=e=>{if(e.key==='Enter')search()};
for(let [id,v] of [['tabMatches','matches'],['tabNew','new'],['tabPending','pending'],['tabConflicts','conflicts'],['tabEdges','edges'],['tabText','text']])$(id).onclick=()=>setTab(v);$('listFilter').onchange=()=>{page=0;renderTable()};$('filter').oninput=()=>{page=0;renderTable()};$('prevPage').onclick=()=>{page--;renderTable()};$('nextPage').onclick=()=>{page++;renderTable()};$('deltaOnly').onchange=renderOutput;$('lang').onchange=()=>setLanguage($('lang').value);$('author').onchange=saved;
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('output').value);status(t('Texte copié.','Text copied.'))}catch{$('output').focus();$('output').select();try{if(document.execCommand('copy'))status(t('Texte copié.','Text copied.'));else status('Ctrl+C')}catch{status('Ctrl+C')}}};$('exportDelta').onclick=()=>exportJSON(false);$('exportAll').onclick=()=>exportJSON(true);$('import').onclick=()=>$('file').click();$('file').onchange=async()=>{let totals={added:0,same:0,clash:0},errors=[];for(let f of $('file').files){try{let r=importPacket(JSON.parse(await f.text()));for(let k of Object.keys(totals))totals[k]+=r[k]}catch(e){errors.push(f.name+': '+e.message)}}$('file').value='';status(`${totals.added} ${t('ajoutés','added')} · ${totals.same} ${t('identiques','identical')} · ${totals.clash} ${t('conflits','conflicts')}${errors.length?' · '+errors.join(' / '):''}`)};
// V6 — explicit beta topology. Never silently promote projected historical edges.
function edgeKey(e){return [e.a,e.b].sort().join('|')}
function normalizeEdge(e,source){if(!e||typeof e.a!=='string'||typeof e.b!=='string'||e.a===e.b)throw Error('Invalid edge endpoints');let a=pointFor(e.a),b=pointFor(e.b);if(!a||!b)throw Error('Unknown beta endpoint');if(Math.hypot(a.x-b.x,a.y-b.y)<1)throw Error('Coincident endpoints');if(!ECONF.some(x=>x[0]===e.status))throw Error('Invalid edge status');let [aa,bb]=[e.a,e.b].sort();let ev=Array.isArray(e.evidence)?e.evidence.slice(0,100).map(x=>({contributor:String(x?.contributor||'').slice(0,60)||null,note:String(x?.note||'').slice(0,1800)})):[];let r={a:aa,b:bb,status:e.status,note:String(e.note||'').slice(0,1800),contributor:String(e.contributor||source||'').slice(0,60)||null,evidence:ev};return {...r,evidence:mergeEvidence(r,r)}}
function mergeEvidence(a,b){let m=new Map();for(let x of [a,b])for(let v of [{contributor:x.contributor||null,note:x.note||''},...(x.evidence||[])])m.set(JSON.stringify(v),v);return [...m.values()].slice(0,100)}
function pickEdge(h){if(!edgePick[0]||edgePick[1]){edgePick=[h,null]}else if(edgePick[0].code===h.code){edgePick=[null,null]}else{edgePick[1]=h;let e=edgeRecords.find(e=>edgeKey(e)===edgeKey({a:edgePick[0].code,b:h.code}));if(e){$('edgeStatus').value=e.status;$('edgeNote').value=e.note||''}}renderSelection();requestDraw();if(edgePick.every(Boolean)&&$('edgeAuto').checked)saveEdge()}
function renderEdgeSelection(){$('edgeA').textContent=edgePick[0]?.code||'—';$('edgeB').textContent=edgePick[1]?.code||'—';$('edgeSave').disabled=!edgePick.every(Boolean)}
function saveEdge(){if(!edgePick.every(Boolean))return;let [a,b]=edgePick;let d=Math.hypot(a.n.x-b.n.x,a.n.y-b.n.y);if(d<1){status('Même position.','Same position.');return}if(d>85&&!confirm(t('Liaison longue : vérifier qu’aucun passif intermédiaire n’est omis. Continuer ?','Long edge: check that no intermediate passive is missing. Continue?')))return;let mid=list(1).some(([k,n])=>{let c=betaCode(k,n);if(c===a.code||c===b.code)return false;let dx=b.n.x-a.n.x,dy=b.n.y-a.n.y,u=((n.x-a.n.x)*dx+(n.y-a.n.y)*dy)/(d*d);return u>.12&&u<.88&&Math.hypot(n.x-a.n.x-u*dx,n.y-a.n.y-u*dy)<2.2});if(mid&&!confirm(t('Un repère se trouve sur le segment. Vérifie les passifs intermédiaires. Continuer ?','A marker lies along the segment. Check intermediate nodes. Continue?')))return;try{let e=normalizeEdge({a:a.code,b:b.code,status:$('edgeStatus').value,note:$('edgeNote').value,contributor:provenance()});let old=edgeRecords.find(x=>edgeKey(x)===edgeKey(e));snapshot();if(old&&old.status===e.status)e.evidence=mergeEvidence(old,e);applyIncoming('edge',e,true);edgePick=$('edgeChain').checked?[b,null]:[null,null];$('edgeNote').value='';saved();renderAll();status(t('Liaison enregistrée : ','Edge saved: ')+e.a+' ↔ '+e.b)}catch(e){status(e.message)}}
function editEdge(e){switchMode('edges');let a=pointFor(e.a),b=pointFor(e.b);edgePick=[{code:e.a,n:a},{code:e.b,n:b}];$('edgeStatus').value=e.status;$('edgeNote').value=e.note||'';let z=Math.min(5,Math.max(.5,Math.min(cv[1].clientWidth,cv[1].clientHeight)/(Math.hypot(a.x-b.x,a.y-b.y)+35)));setView(1,(a.x+b.x)/2,(a.y+b.y)/2,z);renderSelection();requestDraw()}
function removeEdge(e){snapshot();edgeRecords=edgeRecords.filter(x=>edgeKey(x)!==edgeKey(e));edgePick=[null,null];saved();renderAll()}
function drawObservedEdges(g,z){g.save();for(let e of edgeRecords){if($('graphConfirmed').checked&&e.status!=='confirmed')continue;let a=pointFor(e.a),b=pointFor(e.b);if(!a||!b)continue;g.strokeStyle={confirmed:'#70d6bc',probable:'#f5b46b',uncertain:'#a7b4c5',absent:'#f17c83'}[e.status];g.lineWidth=2.2/z;g.setLineDash(e.status==='confirmed'?[]:[5/z,4/z]);g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}g.restore()}
function buildGraph(){let points=new Map(betaList.concat(Object.entries(manual)).map(([k,n])=>[betaCode(k,n),n]));let nodes=[...points].map(([id,p])=>{let m=byBeta(id),nn=byNew(id),o=m&&OLD[m.old.slice(1)],replacement=m&&['replaced_by_socket','old_socket_repurposed','replaced_by_node'].includes(m.change);let kind=nn?.kind||(p.socket||m?.change==='replaced_by_socket'?'jewel':!replacement&&m&&m.confidence==='visuellement identique'?o?.type||'unknown':'unknown');return {id,x:p.x,y:p.y,kind,kindSource:nn?'community_classification':p.socket?'annotated_socket':m?.change==='replaced_by_socket'?'community_replacement':kind!=='unknown'?'historical_projection':'unknown',oldId:m?.old||null,identityStatus:m?.confidence||null,change:m?.change||null,name:nn?.name||(!replacement&&m?.confidence==='visuellement identique'?o?.name||null:null),nameSource:nn?.name?'community_observation':!replacement&&m?.confidence==='visuellement identique'?'historical_projection':null,observedText:nn?.note||null,family:nn?.family||null,classificationConfidence:nn?.confidence||null,projectedHistoricalStats:!replacement&&m?.confidence==='visuellement identique'?o?.stats||[]:[],officialStats:null}});let edges=edgeRecords.map(e=>({...e,conflictPending:conflicts.some(c=>c.kind==='edge'&&edgeKey(c.incoming)===edgeKey(e)),source:'community_observation'}));let adj=Object.fromEntries(nodes.map(n=>[n.id,[]]));let decorative=new Set(nodes.filter(n=>n.kind==='decorative').map(n=>n.id));for(let e of edges)if(e.status==='confirmed'&&!e.conflictPending&&!decorative.has(e.a)&&!decorative.has(e.b)&&adj[e.a]&&adj[e.b]){adj[e.a].push(e.b);adj[e.b].push(e.a)}let seen=new Set(),components=[];for(let n of nodes){if(seen.has(n.id)||!adj[n.id].length)continue;let todo=[n.id],sz=0;seen.add(n.id);while(todo.length){let id=todo.pop();sz++;for(let q of adj[id])if(!seen.has(q)){seen.add(q);todo.push(q)}}components.push(sz)}let m=new Map(entries.filter(e=>e.beta&&e.confidence==='visuellement identique').map(e=>[e.old.slice(1),e.beta]));let observedKeys=new Set(edges.map(edgeKey)),projected=new Map();for(let [a,b] of EDGES){if(!m.has(String(a))||!m.has(String(b)))continue;let e={a:m.get(String(a)),b:m.get(String(b)),source:'historical_projection',status:'unverified'};if(e.a!==e.b&&!observedKeys.has(edgeKey(e)))projected.set(edgeKey(e),e)}let possibleAliases=[],grid=new Map();for(let n of nodes){let x=Math.floor(n.x/4),y=Math.floor(n.y/4);for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)for(let q of grid.get((x+dx)+','+(y+dy))||[]){let distance=Math.hypot(n.x-q.x,n.y-q.y);if(distance<=4)possibleAliases.push({a:q.id,b:n.id,distancePx:+distance.toFixed(2)})}let key=x+','+y;if(!grid.has(key))grid.set(key,[]);grid.get(key).push(n)}return {schema:'poe2-preview-graph-v1',baseline:BASE_ID,coordinateSystem:{type:'image_pixels',width:2005,height:2048,origin:'top_left',yDirection:'down'},nodes,edges,adjacencyConfirmed:adj,possibleAliases,projectedEdges:[...projected.values()],unresolvedEdgeConflicts:conflicts.filter(c=>c.kind==='edge'),unresolvedNodeConflicts:conflicts.filter(c=>c.kind!=='edge'),summary:{nodes:nodes.length,confirmedEdges:Object.values(adj).reduce((a,b)=>a+b.length,0)/2,connectedComponents:components.sort((a,b)=>b-a),isolatedNodes:nodes.length-seen.size},disclaimer:'Unofficial preview observations. Local IDs are not GGG IDs. Adjacency contains only explicitly confirmed non-disputed links. Historical stats and projected edges are hypotheses; no official beta stats. Possible aliases are flagged, not merged; class starts and non-allocatable nodes require review. Not a complete or directly importable PoB tree.'}}
function exportGraph(){let data=buildGraph(),a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.href=u;a.download='PoE2_preview_developer_graph.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1200);status(t('Graphe exporté. ','Graph exported. ')+data.summary.confirmedEdges+' '+t('liaisons confirmées sans conflit','confirmed undisputed edges'))}
// V7: independent observations of beta stats + moderated import inbox.
let nodeDetails={},decisions=[],inspect=[null,null],arbIndex=0,editBeta=null;
const SC=[['unknown','Inconnues / non renseignées','Unknown / not entered'],['estimated','Estimées','Estimated'],['tooltip','Tooltip transcrit (aperçu)','Transcribed preview tooltip'],['official','Source officielle publiée','Published official source']];
Object.assign(I,{inspectOld:['0.5 · Statistiques historiques','0.5 · Historical stats'],inspectBeta:['1.0 · Fiche du passif','1.0 · Node details'],inspectReadOnly:['Référence historique · lecture seule','Historical reference · read only'],inspectEdit:['Modifier le node 1.0','Edit 1.0 node'],inspectPair:['Centrer sur le correspondant','Locate counterpart'],insCert:['Statut des valeurs','Stat confidence'],insStats:['Statistiques 1.0 · une par ligne','1.0 stats · one per line'],insSource:['Source (lien, vidéo, minutage, capture)','Source (URL, video, timestamp, screenshot)'],insSave:['Enregistrer la fiche','Save details'],insCancel:['Annuler la saisie','Cancel edit'],arbTitle:['5 · Arbitrage des contributions','5 · Contribution review'],arbAll:['Toutes les propositions','All proposals'],arbConflicts:['Désaccords','Conflicts'],arbNew:['Sans conflit','No conflict'],arbLocate:['Localiser sur les cartes','Locate on maps'],arbLocal:['Ma base actuelle','My current database'],arbIncoming:['Proposition du contributeur','Contributor proposal'],arbNote:['Motif de décision (facultatif)','Decision note (optional)'],arbAccept:['Accepter la proposition','Accept proposal'],arbReject:['Garder ma base / refuser','Keep mine / reject'],arbBatch:['Accepter les ajouts sans conflit','Accept non-conflicting additions'],arbLog:['Journal des décisions','Decision log'],arbPolicy:['Aucun import ne modifie les données actives avant arbitrage. Les ajouts en lot sont revérifiés. Les sources et les propositions refusées restent dans le journal.','Imports never change active records before review. Batch additions are rechecked. Sources and rejected proposals remain in the log.'],restoreBackup:['Restaurer une sauvegarde','Restore backup'],tabConflicts:['Arbitrage des imports','Import review']});
const baseState=state,baseRestore=restore,baseLanguage=setLanguage,baseRenderSelection=renderSelection,baseSelectNode=selectNode,baseFocusOld=focusOld,baseFocusBeta=focusBeta,baseFocusReview=focusReview,baseEditMatch=editMatch,baseRenderTable=renderTable,baseRenderAll=renderAll,baseRenderMetrics=renderMetrics,basePacket=packet,baseGraph=buildGraph,baseRenderOutput=renderOutput,baseShowTip=showTip,baseSwitchMode=switchMode;
state=function(){return {...baseState(),nodeDetails,decisions}};
restore=function(s){nodeDetails=s.nodeDetails||{};decisions=s.decisions||[];inspect=[null,null];editBeta=null;arbIndex=0;$('insForm').hidden=true;baseRestore(s)};
setLanguage=function(l){baseLanguage(l);options('insKind',KINDS,'unknown');options('insFamily',FAMILIES,'unknown');options('insCert',SC,'unknown');renderInspector();renderArb()};
function oldTitle(code){let n=OLD[code?.slice(1)];return n?code+' · '+n.name:code||'—'}
function projection(code){let m=byBeta(code),o=m&&OLD[m.old.slice(1)];return m&&o&&['visual_match','moved'].includes(m.change)&&m.confidence==='visuellement identique'?o.stats.map(clean):[]}
function betaSummary(code){if(!code)return '';let p=pointFor(code),d=nodeDetails[code],n=byNew(code),m=byBeta(code);let parts=[d?.name||n?.name||(p?.socket?'Jewel Socket':m?oldTitle(m.old)+' ('+t('identité supposée','projected identity')+')':t('Repère non identifié','Unidentified marker'))];if(d){parts.push(t('Type : ','Type: ')+fmt(KINDS,d.kind)+' · '+fmt(FAMILIES,d.family),t('Statut : ','Status: ')+fmt(SC,d.confidence));if(d.stats.length)parts.push(...d.stats);if(d.source)parts.push(t('Source : ','Source: ')+d.source);if(d.note)parts.push(d.note)}else{parts.push(t('Valeurs 1.0 non renseignées','1.0 stats not entered'));if(n?.note)parts.push(t('Observation : ','Observation: ')+n.note)}let h=projection(code);if(h.length)parts.push('\n'+t('Projection 0.5 — non confirmée en 1.0','0.5 projection — not confirmed for 1.0'),...h);return parts.join('\n')}
function renderInspector(){let a=inspect[0],b=inspect[1],o=a&&OLD[a.slice(1)];$('insOldTitle').textContent=oldTitle(a);$('insOldStats').textContent=o?o.stats.map(clean).join('\n')||t('Aucune statistique','No stats'):t('Clique sur un passif de la carte 0.5.','Click a passive on the 0.5 map.');$('insBetaTitle').textContent=b||'—';$('insBetaStats').textContent=b?betaSummary(b):t('Clique sur un passif de la carte 1.0.','Click a passive on the 1.0 map.');$('insEdit').disabled=!b;$('insPair').disabled=!(b&&byBeta(b)||a&&byOld(a.slice(1))?.beta);if(editBeta&&editBeta!==b){$('insForm').hidden=true;editBeta=null}}
renderSelection=function(){baseRenderSelection();if(selection[0])inspect[0]=selection[0].code;if(selection[1])inspect[1]=selection[1].code;if(newPick)inspect[1]=newPick.code;if(mode==='edges'&&edgePick[1])inspect[1]=edgePick[1].code;else if(mode==='edges'&&edgePick[0])inspect[1]=edgePick[0].code;let r=reviewEntry();if(r)inspect=[r.old,r.beta];renderInspector()};
selectNode=function(side,h){inspect[side]=h.code;renderInspector();baseSelectNode(side,h)};
focusOld=function(k,sel=false){inspect[0]='O'+k;let r=baseFocusOld(k,sel);renderInspector();return r};
focusBeta=function(code){if(pointFor(code))inspect[1]=code;let r=baseFocusBeta(code);renderInspector();return r};
focusReview=function(code){let e=entries.find(x=>x.old===code);if(e)inspect=[e.old,e.beta];return baseFocusReview(code)};
editMatch=function(e){inspect=[e.old,e.beta];return baseEditMatch(e)};
showTip=function(side,h,e){baseShowTip(side,h,e);if(side&&h){let tip=$('tip');tip.lastElementChild.textContent=betaSummary(h.code);tip.style.top=Math.max(6,Math.min(e.clientY+14,innerHeight-tip.offsetHeight-8))+'px'}};
function normalizeDetail(d,source){let p=pointFor(d?.beta);if(!p)throw Error('Invalid beta node details ID');if(!Array.isArray(d.stats)||d.stats.length>80||d.stats.some(x=>typeof x!=='string'))throw Error('Invalid stats list');let confidence=SC.some(x=>x[0]===d.confidence)?d.confidence:'unknown',src=String(d.source||'').trim().slice(0,1800),stats=d.stats.map(x=>x.trim().slice(0,600)).filter(Boolean);if(['tooltip','official'].includes(confidence)&&(!stats.length||!src))throw Error('Tooltip / official stats require text and source');return {beta:d.beta,name:String(d.name||'').slice(0,120),kind:KINDS.some(x=>x[0]===d.kind)?d.kind:'unknown',family:FAMILIES.some(x=>x[0]===d.family)?d.family:'unknown',confidence,stats,source:src,note:String(d.note||'').slice(0,1800),contributor:String(d.contributor||source||'').slice(0,60)||null}}
$('insEdit').onclick=()=>{let b=inspect[1];if(!b)return;let d=nodeDetails[b],n=byNew(b),p=pointFor(b),m=byBeta(b),o=m&&OLD[m.old.slice(1)];editBeta=b;$('insName').value=d?.name||n?.name||'';$('insKind').value=d?.kind||n?.kind||(p.socket||m?.change==='replaced_by_socket'?'jewel':o&&['visual_match','moved'].includes(m.change)?o.type:'unknown');$('insFamily').value=d?.family||n?.family||'unknown';$('insCert').value=d?.confidence||'unknown';$('insStats').value=d?.stats.join('\n')||'';$('insSource').value=d?.source||'';$('insNote').value=d?.note||'';$('insForm').hidden=false};
$('insCancel').onclick=()=>{editBeta=null;$('insForm').hidden=true};
$('insSave').onclick=()=>{if(!editBeta)return;try{let d=normalizeDetail({beta:editBeta,name:$('insName').value,kind:$('insKind').value,family:$('insFamily').value,confidence:$('insCert').value,stats:$('insStats').value.split(/\r?\n/),source:$('insSource').value,note:$('insNote').value,contributor:provenance()});snapshot();ensurePoint(d.beta);nodeDetails[d.beta]=d;editBeta=null;$('insForm').hidden=true;saved();renderAll();status('Fiche bêta enregistrée.','Beta details saved.')}catch(e){status(e.message)}};
$('insPair').onclick=()=>{let b=inspect[1],a=inspect[0],m=b&&byBeta(b)||a&&byOld(a.slice(1));if(!m?.beta)return;$('sync').checked=false;focusOld(m.old.slice(1));focusBeta(m.beta);requestDraw()};
function detailSig(d){return JSON.stringify([d.beta,d.name,d.kind,d.family,d.confidence,d.stats,d.source,d.note])}
function localRecord(kind,e){return kind==='detail'?nodeDetails[e.beta]:kind==='edge'?edgeRecords.find(x=>edgeKey(x)===edgeKey(e)):kind==='match'?entries.find(x=>x.old===e.old):byNew(e.beta)}
function semantic(kind,e){return kind==='detail'?detailSig(e):kind==='edge'?JSON.stringify([edgeKey(e),e.status,e.note||'']):kind==='match'?signature(e):nsig(e)}
function proposalReason(kind,e){let local=localRecord(kind,e);if(local&&semantic(kind,local)!==semantic(kind,e))return 'different_record';if(kind==='detail')return null;return conflictReason(kind,e)}
function affected(kind,e){let rows=[],l=localRecord(kind,e);if(l)rows.push(l);if(kind==='match'&&e.beta){let other=byBeta(e.beta),n=byNew(e.beta);if(other&&other!==l)rows.push(other);if(n)rows.push(n)}if(kind==='new'){let m=byBeta(e.beta);if(m)rows.push(m)}return rows}
function sameProposal(c,k,e){return c.kind===k&&semantic(k,c.incoming)===semantic(k,e)&&c.incoming.contributor===e.contributor}
function norm(k,e,src){return k==='detail'?normalizeDetail(e,src):k==='edge'?normalizeEdge(e,src):k==='new'?normalizeNew(e,src):normalizeMatch(e,src)}
// Public-release candidate: untrusted contribution boundary.
const IMPORT_LIMIT=12*1024*1024, RECORD_LIMIT=20000;
function plainRecord(o){return !!o&&typeof o==='object'&&!Array.isArray(o)&&Object.getPrototypeOf(o)===Object.prototype}
function validatePacketShape(o){
  if(Array.isArray(o)){if(o.length>RECORD_LIMIT||o.some(x=>!plainRecord(x)))throw Error('Invalid legacy record list');return o}
  if(!plainRecord(o)||!Array.isArray(o.matches))throw Error('Invalid contribution object');
  let count=0;
  for(const k of ['matches','newNodes','edges','nodeDetails','conflicts','decisions']){
    if(o[k]===undefined)continue;
    if(!Array.isArray(o[k])||o[k].some(x=>!plainRecord(x)))throw Error('Invalid '+k);
    count+=o[k].length;
  }
  if(count>RECORD_LIMIT)throw Error('Too many records');
  if(o.contributor!==undefined&&o.contributor!==null&&typeof o.contributor!=='string')throw Error('Invalid contributor');
  if(o.scope!==undefined&&!['full','contribution'].includes(o.scope))throw Error('Invalid scope');
  for(const c of [...(o.conflicts||[]),...(o.decisions||[])]){
    if(!['match','new','edge','detail'].includes(c.kind)||!plainRecord(c.incoming))throw Error('Invalid proposal record');
  }
  for(const c of o.decisions||[])if(!['accepted','rejected'].includes(c.decision)||!Array.isArray(c.before)||c.before.some(x=>!plainRecord(x)))throw Error('Invalid decision record');
  return o;
}
async function readAtlasJSON(f){
  if(!f||f.size>IMPORT_LIMIT)throw Error('JSON exceeds 12 MiB limit');
  let o=JSON.parse(await f.text(),(k,v)=>{if(['__proto__','constructor','prototype'].includes(k))throw Error('Forbidden property: '+k);return v});
  let stack=[[o,0]],count=0;
  while(stack.length){let [v,d]=stack.pop();if(++count>800000||d>24)throw Error('JSON complexity limit');if(v&&typeof v==='object'){for(let x of Object.values(v))stack.push([x,d+1])}else if(typeof v==='string'&&v.length>12000)throw Error('Oversized text value')}
  return validatePacketShape(o);
}
function uniqueRecords(list,key,label){let ids=new Set();for(const e of list){let k=key(e);if(k==null)continue;if(ids.has(k))throw Error('Duplicate '+label+': '+k);ids.add(k)}}
function queuePacket(raw,filename=''){validatePacketShape(raw);let legacy=Array.isArray(raw),o=legacy?{matches:raw}:raw;if(!o||!Array.isArray(o.matches)||(!legacy&&!['poe2-tree-community-v5','poe2-tree-community-v6','poe2-tree-community-v7'].includes(o.schema)))throw Error('Unsupported JSON format');if(!legacy&&o.baseline!==BASE_ID)throw Error('Different atlas baseline');for(let k of ['newNodes','edges','nodeDetails','conflicts'])if(o[k]!==undefined&&!Array.isArray(o[k]))throw Error('Invalid '+k);let src=o.contributor||filename,rec=[...o.matches.map(e=>['match',e]),...(o.newNodes||[]).map(e=>['new',e]),...(o.edges||[]).map(e=>['edge',e]),...(o.nodeDetails||[]).map(e=>['detail',e])].map(([k,e])=>[k,norm(k,e,src)]);if(o.scope==='full')for(let c of o.conflicts||[]){if(!['match','new','edge','detail'].includes(c.kind))throw Error('Invalid conflict type');rec.push([c.kind,norm(c.kind,c.incoming,src)])}let added=0,same=0,clash=0;snapshot();for(let [k,e] of rec){let local=localRecord(k,e);if(local&&semantic(k,local)===semantic(k,e)){same++;continue}if(conflicts.some(c=>sameProposal(c,k,e))||decisions.some(c=>c.decision==='rejected'&&sameProposal(c,k,e))){same++;continue}let reason=proposalReason(k,e);conflicts.push({kind:k,incoming:e,reason:reason||'new_proposal',file:filename,receivedAt:new Date().toISOString()});if(reason)clash++;else added++}saved();renderAll();return {added,same,clash}}
importPacket=queuePacket;
function arbItems(){let f=$('arbFilter').value;return conflicts.map((c,i)=>({c,i})).filter(({c})=>{let conflict=!!proposalReason(c.kind,c.incoming);return f==='all'||(f==='conflict'?conflict:!conflict)})}
function currentArb(){let arr=arbItems();arbIndex=Math.max(0,Math.min(arbIndex,arr.length-1));return arr[arbIndex]}
function displayRecord(e){if(!e)return '—';return Object.entries(e).filter(([k,v])=>v!==null&&v!==''&&!['position','rejectedPosition','evidence'].includes(k)).map(([k,v])=>k+': '+(Array.isArray(v)?v.join('\n  '):String(v))).join('\n')}
function renderArb(){let cur=currentArb(),all=arbItems();$('arbCount').textContent=(cur?arbIndex+1:0)+' / '+all.length+' · '+conflicts.length+' '+t('en attente','pending');let c=cur?.c,e=c?.incoming,k=c?.kind;let rows=e?affected(k,e):[];$('arbMeta').textContent=c?`${k} · ${e.contributor||t('Anonyme','Anonymous')} · ${c.file||''}\n${proposalReason(k,e)||t('Ajout sans conflit','Non-conflicting addition')}`:t('Aucune proposition à arbitrer.','No pending proposals.');$('arbLocal').textContent=rows.length?rows.map(displayRecord).join('\n\n——\n\n'):'—';$('arbIncoming').textContent=e?displayRecord(e):'—';let local=e&&localRecord(k,e);$('arbDiff').textContent=e&&local?t('Champs différents : ','Changed fields: ')+Object.keys(e).filter(x=>!['contributor','position','evidence'].includes(x)&&JSON.stringify(e[x])!==JSON.stringify(local[x])).join(', '):'';for(let id of ['arbAccept','arbReject','arbSkip','arbLocate'])$(id).disabled=!cur;$('arbPrev').disabled=arbIndex<=0;$('arbNext').disabled=arbIndex>=all.length-1;$('arbBatch').disabled=!conflicts.some(c=>!proposalReason(c.kind,c.incoming)&&!localRecord(c.kind,c.incoming));$('arbLog').replaceChildren(...decisions.slice(-100).reverse().map(d=>{let p=document.createElement('p');p.textContent=`${d.at||''} · ${d.decision} · ${d.kind} · ${d.incoming?.old||d.incoming?.beta||edgeKey(d.incoming||{})} · ${d.note||''}`;return p}));}
function applyProposal(c){let e=c.incoming;if(c.kind==='detail'){ensurePoint(e.beta);nodeDetails[e.beta]=e}else applyIncoming(c.kind,e,true)}
function decideArb(i,accept,note='',batch=false){let c=conflicts[i];if(!c)return false;let rows=affected(c.kind,c.incoming),reason=proposalReason(c.kind,c.incoming);if(accept&&reason&&!batch&&!confirm(t('Cette proposition peut remplacer des données existantes. Confirmer ?','This proposal may replace existing records. Confirm?')))return false;if(!batch)snapshot();let before=clone(rows);if(accept)applyProposal(c);decisions.push({...clone(c),decision:accept?'accepted':'rejected',before,reviewer:provenance(),note,at:new Date().toISOString()});conflicts.splice(i,1);if(!batch){$('arbNote').value='';saved();renderAll()}return true}
$('arbPrev').onclick=()=>{arbIndex--;renderArb()};$('arbNext').onclick=()=>{arbIndex++;renderArb()};$('arbFilter').onchange=()=>{arbIndex=0;renderArb()};$('arbSkip').onclick=()=>{arbIndex=(arbIndex+1)%Math.max(1,arbItems().length);renderArb()};$('arbAccept').onclick=()=>{let c=currentArb();if(c)decideArb(c.i,true,$('arbNote').value)};$('arbReject').onclick=()=>{let c=currentArb();if(c)decideArb(c.i,false,$('arbNote').value)};
$('arbBatch').onclick=()=>{if(!confirm(t('Accepter uniquement les ajouts sans conflit ?','Accept non-conflicting additions only?')))return;snapshot();let count=0;for(let i=0;i<conflicts.length;){let c=conflicts[i];if(!proposalReason(c.kind,c.incoming)&&!localRecord(c.kind,c.incoming)){decideArb(i,true,$('arbNote').value,true);count++}else i++}$('arbNote').value='';saved();renderAll();status(count+' '+t('ajouts acceptés','additions accepted'))};
$('arbLocate').onclick=()=>{let c=currentArb()?.c;if(!c)return;let e=c.incoming;$('sync').checked=false;if(e.old)focusOld(e.old.slice(1));if(e.beta){focusBeta(e.beta);let m=byBeta(e.beta);if(!e.old&&m)focusOld(m.old.slice(1))}else if(e.a){let a=pointFor(e.a),b=pointFor(e.b);if(a&&b){inspect[1]=e.a;setView(1,(a.x+b.x)/2,(a.y+b.y)/2,Math.min(6,Math.min(cv[1].clientWidth,cv[1].clientHeight)/(Math.hypot(a.x-b.x,a.y-b.y)+30)))}}renderInspector();requestDraw()};
renderTable=function(){if(tab==='conflicts'){$('listBox').hidden=true;$('paging').hidden=true;$('textBox').hidden=true;for(let id of ['tabMatches','tabNew','tabPending','tabConflicts','tabEdges','tabText'])$(id).classList.toggle('active',id==='tabConflicts');$('arbitration').hidden=false;renderArb();return}$('arbitration').hidden=true;baseRenderTable()};
renderMetrics=function(){baseRenderMetrics();let el=document.createElement('span');el.className='metric';el.textContent=Object.keys(nodeDetails).length+' '+t('fiches 1.0','1.0 details')+' · '+decisions.length+' '+t('décisions','decisions');$('metrics').append(el)};
renderAll=function(){baseRenderAll();renderInspector();renderArb()};
$('modeArb').onclick=()=>{setTab('conflicts');$('arbitration').scrollIntoView({block:'nearest'})};
$('file').onchange=async()=>{let totals={added:0,same:0,clash:0},errors=[];for(let f of $('file').files){try{let r=queuePacket(await readAtlasJSON(f),f.name);for(let k of Object.keys(totals))totals[k]+=r[k]}catch(e){errors.push(f.name+': '+e.message)}}$('file').value='';arbIndex=0;setTab('conflicts');status(`${totals.added+totals.clash} ${t('propositions en attente','proposals pending')} · ${totals.clash} ${t('désaccords','conflicts')} · ${totals.same} ${t('identiques / déjà traitées','identical / already handled')}${errors.length?' · '+errors.join(' / '):''}`)};
packet=function(all){let p=basePacket(all);p.schema='poe2-tree-community-v7';p.nodeDetails=Object.values(nodeDetails);if(all)p.decisions=decisions;return p};
renderOutput=function(){baseRenderOutput();let tail=Object.values(nodeDetails).map(d=>`DETAIL ${d.beta} | ${d.confidence} | ${d.stats.join(' / ')} | ${d.source}`);if(tail.length)$('output').value+='\n'+tail.join('\n')};
buildGraph=function(){let g=baseGraph();for(let n of g.nodes){let d=nodeDetails[n.id];if(!d)continue;n.betaDetails=clone(d);if(d.kind!=='unknown'){n.kind=d.kind;n.kindSource='community_observation'}if(d.family!=='unknown')n.family=d.family;if(d.name){n.name=d.name;n.nameSource='community_observation'}n.observedStats=d.confidence==='tooltip'?d.stats:[];n.reportedOfficialStats=d.confidence==='official'?d.stats:[];n.estimatedStats=d.confidence==='estimated'?d.stats:[];n.statsSource=d.source||null;n.statsConfidence=d.confidence;n.officialStats=null}let bad=new Set(g.nodes.filter(n=>n.kind==='decorative').map(n=>n.id));for(let id of Object.keys(g.adjacencyConfirmed)){g.adjacencyConfirmed[id]=bad.has(id)?[]:g.adjacencyConfirmed[id].filter(q=>!bad.has(q))}let seen=new Set(),sizes=[];for(let id of Object.keys(g.adjacencyConfirmed)){if(seen.has(id)||!g.adjacencyConfirmed[id].length)continue;let stack=[id],size=0;seen.add(id);while(stack.length){let a=stack.pop();size++;for(let b of g.adjacencyConfirmed[a])if(!seen.has(b)){seen.add(b);stack.push(b)}}sizes.push(size)}g.summary.confirmedEdges=Object.values(g.adjacencyConfirmed).reduce((a,b)=>a+b.length,0)/2;g.summary.connectedComponents=sizes.sort((a,b)=>b-a);g.summary.isolatedNodes=g.nodes.length-seen.size;for(let n of g.nodes){n.historicalSkillHashCandidate=/^O\d+$/.test(n.oldId||'')?Number(n.oldId.slice(1)):null}g.summary.betaDetails=Object.keys(nodeDetails).length;g.pendingProposals=clone(conflicts);g.disclaimer+=' Beta stats are contributor reports with sources; officialStats remains null until independently validated.';return g};
// Full backup restore is deliberately separate from contributor import.
$('restoreBackup').onclick=()=>$('backupFile').click();$('backupFile').onchange=async()=>{let f=$('backupFile').files[0];$('backupFile').value='';if(!f)return;try{let o=await readAtlasJSON(f);if(!o||o.scope!=='full'||o.baseline!==BASE_ID||!['poe2-tree-community-v5','poe2-tree-community-v6','poe2-tree-community-v7'].includes(o.schema))throw Error('A full backup from the same atlas is required');let es=o.matches.map(e=>normalizeMatch(e,o.contributor)),ns=(o.newNodes||[]).map(e=>normalizeNew(e,o.contributor)),ed=(o.edges||[]).map(e=>normalizeEdge(e,o.contributor)),ds=(o.nodeDetails||[]).map(e=>normalizeDetail(e,o.contributor)),cs=(o.conflicts||[]).map(c=>({...c,incoming:norm(c.kind,c.incoming,o.contributor)}));uniqueRecords(es,e=>e.old,'historical ID');uniqueRecords(es,e=>e.beta,'beta match');uniqueRecords(ns,e=>e.beta,'new node');uniqueRecords(ed,edgeKey,'edge');uniqueRecords(ds,e=>e.beta,'node details');if(!confirm(t('Remplacer ta base active par cette sauvegarde complète ? Exporte ta base avant si nécessaire.','Replace active database with this full backup? Export your current data first if needed.')))return;snapshot();entries=es;newNodes=ns;edgeRecords=ed;nodeDetails=Object.fromEntries(ds.map(d=>[d.beta,d]));conflicts=cs;decisions=Array.isArray(o.decisions)?o.decisions:[];manual={};for(let e of es)if(e.beta)ensurePoint(e.beta);for(let e of ns.concat(ds))ensurePoint(e.beta);for(let e of ed){ensurePoint(e.a);ensurePoint(e.b)}inspect=[null,null];selection=[null,null];newPick=null;reviewOld=null;edgePick=[null,null];editBeta=null;$('insForm').hidden=true;saved();renderAll();status('Sauvegarde restaurée.','Backup restored.')}catch(e){status(e.message)}};
I.help5=['Travail local. Exporte ta contribution en JSON. Les imports de collaborateurs attendent ton arbitrage. Le JSON complet sert de sauvegarde : utilise le bouton Restaurer une sauvegarde pour le recharger.','Local only. Export your JSON contribution. Collaborator imports await review. Full JSON is a backup: use Restore backup to reload it.'];

// PoB-oriented exchange format. This is a fragment, NOT a loadable PoB tree version.
function pobPreviewId(code) {
  let m;
  if ((m=/^B-C(\d+)$/.exec(code)) && +m[1]<=65535) return 1000000+Number(m[1]);
  if ((m=/^J(\d+)$/.exec(code)) && +m[1]<=65535) return 2000000+Number(m[1]);
  if ((m=/^B-P-(0|[1-9]\d*)-(0|[1-9]\d*)$/.exec(code)) && +m[1]<2005 && +m[2]<2048) return 10000000+Number(m[1])*4096+Number(m[2]);
  throw Error('Unsupported atlas ID: '+code);
}
function buildPobPreview() {
  const g=buildGraph(), byId=new Map(g.nodes.map(n=>[n.id,n]));
  const touched=new Set(g.edges.flatMap(e=>[e.a,e.b]));
  const supported=g.nodes.filter(n=>n.oldId||n.betaDetails||n.kindSource!=='unknown'||touched.has(n.id));
  const included=supported.filter(n=>n.kind!=='decorative');
  const ids=new Map(included.map(n=>[n.id,pobPreviewId(n.id)]));
  if(new Set(ids.values()).size!==ids.size)throw Error('Synthetic ID collision');
  const nodes={},groups={},nodeMetadata={},connectionsSeen=new Set(),confirmedEdges=[];
  // Old-tree atlas registration: px = 0.077 * historical tree units + offset.
  // Beta positions use the same frame as a provisional scale, not official game coordinates.
  for(const n of included){
    const id=ids.get(n.id),x=Math.round((n.x-982)/0.077*100)/100,y=Math.round((n.y-1015)/0.077*100)/100;
    const reported=n.reportedOfficialStats||[],observed=n.observedStats||[];
    const stats=reported.length?reported:observed;
    nodes[id]={skill:id,stringId:'community_preview_'+n.id,name:n.name||('Unknown '+n.id),group:id,orbit:0,orbitIndex:0,stats:stats.slice(),connections:[]};
    if(n.kind==='notable')nodes[id].isNotable=true;
    if(n.kind==='keystone')nodes[id].isKeystone=true;
    if(n.kind==='jewel')nodes[id].isJewelSocket=true;
    groups[id]={x,y,orbits:[0],nodes:[id]};
    nodeMetadata[id]={atlasId:n.id,historicalId:n.oldId||null,historicalSkillHashCandidate:n.historicalSkillHashCandidate??null,kind:n.kind,kindSource:n.kindSource,identityStatus:n.identityStatus,change:n.change,nameSource:n.nameSource,family:n.family,pixelPosition:{x:n.x,y:n.y},statsStatus:reported.length?'reported_official_unverified':observed.length?'tooltip_reported':'unknown',statsSource:n.statsSource||null,observedStats:observed,reportedOfficialStats:reported,estimatedStats:n.estimatedStats||[],projectedHistoricalStats:n.projectedHistoricalStats||[],details:n.betaDetails||null,requiresClassStartReview:n.kind==='class_start',requiresIdentityReview:n.kind==='unknown'||n.identityStatus!=='visuellement identique'};
  }
  for(const [a,neighbours] of Object.entries(g.adjacencyConfirmed)){
    if(!ids.has(a))continue;
    for(const b of neighbours){
      if(!ids.has(b)||a===b||!(g.adjacencyConfirmed[b]||[]).includes(a))continue;
      const x=ids.get(a),y=ids.get(b),lo=Math.min(x,y),hi=Math.max(x,y),key=lo+':'+hi;
      if(connectionsSeen.has(key))continue;
      connectionsSeen.add(key);nodes[lo].connections.push({id:hi,orbit:0});confirmedEdges.push({from:lo,to:hi});
    }
  }
  const translate=e=>({...e,from:ids.get(e.a)??null,to:ids.get(e.b)??null});
  const vals=Object.values(groups),bounds=vals.length?{min_x:Math.floor(Math.min(...vals.map(x=>x.x))),max_x:Math.ceil(Math.max(...vals.map(x=>x.x))),min_y:Math.floor(Math.min(...vals.map(x=>x.y))),max_y:Math.ceil(Math.max(...vals.map(x=>x.y)))}:{};
  return {schema:'poe2-community-pob-preview-fragment-v1',baseline:g.baseline,targetVersion:'1.0-preview',reference:'PathOfBuildingCommunity/PathOfBuilding-PoE2 src/TreeData/0_5/tree.lua and src/Classes/PassiveTree.lua (local archive)',directlyLoadableInPoB:false,coordinateSystem:{source:g.coordinateSystem,transform:{x:'(pixelX - 982) / 0.077',y:'(pixelY - 1015) / 0.077'},status:'approximate historical scale; beta registration not official'},syntheticIds:{official:false,range:'above 65535; not usable in official build codes',stableForAtlasCode:true},treeFragment:{...bounds,nodes,groups,jewelSlots:included.filter(n=>n.kind==='jewel').map(n=>ids.get(n.id))},nodeMetadata,atlasToNumericId:Object.fromEntries(ids),confirmedEdges,reportedEdges:g.edges.map(translate),projectedEdges:g.projectedEdges.map(translate),possibleAliases:g.possibleAliases,unresolvedNodeConflicts:g.unresolvedNodeConflicts,unresolvedEdgeConflicts:g.unresolvedEdgeConflicts,pendingProposals:g.pendingProposals,excludedMarkers:g.nodes.filter(n=>!ids.has(n.id)).map(n=>({id:n.id,x:n.x,y:n.y,kind:n.kind,reason:n.kind==='decorative'?'non-allocatable':'unidentified candidate'})),summary:{fragmentNodes:included.length,confirmedEdges:confirmedEdges.length,projectedEdges:g.projectedEdges.length,excludedMarkers:g.nodes.length-included.length,reportedStatsNodes:Object.values(nodes).filter(n=>n.stats.length).length,unresolvedAliases:g.possibleAliases.length},limitations:['Partial data fragment only. Do not copy over TreeData/0_5/tree.lua.','Synthetic IDs are not GGG IDs and are intentionally outside the 16-bit range.','Class starts, ascendancies, attribute options, official orbit geometry, connector curvature, sprite assets and tree version registration are not reconstructed.','One group per node, orbit=0, straight connections: placeholder geometry.','Historical and estimated modifiers are outside stats. Tooltip/official reports are contributor-supplied, not independently verified.','Only explicitly confirmed, undisputed, non-decorative connections are in treeFragment.nodes.connections; other links are separate.','Nearby markers can be aliases; no automatic merging.']};
}
I.exportPob=['Export PoB · aperçu','PoB export · preview'];
$('exportPob').onclick=()=>{try{const data=buildPobPreview();const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='PoE2_PoB_preview_fragment.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1200);status(t('Fragment PoB exporté (non importable directement). ','PoB fragment exported (not directly loadable). ')+data.summary.fragmentNodes+' nodes · '+data.summary.confirmedEdges+' edges')}catch(e){status(e.message)}};


// Guided contribution submission: the counts describe the actual exported packet.
Object.assign(I,{
 submitContribution:['Envoyer ma contribution','Submit my contribution'],
 contributionIntro:['Même quelques observations sont utiles ! Voici comment les transmettre.','Even a few observations help! Here is how to submit them.'],
 contributionStep1:['Télécharge ton fichier JSON de contribution.','Download your contribution JSON file.'],
 contributionStep2:['Ouvre le formulaire GitHub (un compte gratuit suffit, aucun code requis).','Open the GitHub form (a free account is required; no coding needed).'],
 contributionForm:['Ouvrir le formulaire GitHub ↗','Open GitHub contribution form ↗'],
 contributionStep3:['Glisse le fichier JSON dans le champ prévu, confirme les conditions et clique sur Submit new issue.','Drag the JSON file into the upload field, confirm the terms and click Submit new issue.'],
 contributionPrivacy:['La contribution est publique et sera vérifiée avant intégration. Ne partage aucune donnée privée.','Your submission is public and will be reviewed before merging. Do not share private information.'],
 contributionLocal:['Le téléchargement ne transmet ni ne supprime tes modifications. Les chiffres indiquent les enregistrements exportables depuis la base initiale, y compris les imports acceptés.','Downloading does not submit or clear your changes. Counts show exportable records relative to the initial baseline, including accepted imports.']
});
function refreshContributionCounts(){
 const p=packet(false), counts=[[p.matches.length,t('Rapprochements modifiés','Changed matches')],[p.newNodes.length,t('Nouveaux candidats','New candidates')],[p.edges.length,t('Observations de liens','Edge observations')],[p.nodeDetails.length,t('Fiches de passifs','Node details')]];
 const total=counts.reduce((sum,c)=>sum+c[0],0);
 $('submitContribution').textContent=tr('submitContribution')+' ('+total+')';
 $('contributionCounts').replaceChildren(...counts.map(([n,label])=>{const item=document.createElement('span');item.className='metric';const b=document.createElement('b');b.textContent=n.toLocaleString(lang);item.append(b,document.createTextNode(label));return item}));
 $('exportDelta').disabled=total===0;
}
const contributionRenderAll=renderAll;
renderAll=function(){contributionRenderAll();refreshContributionCounts()};
$('submitContribution').onclick=()=>{refreshContributionCounts();$('contributionDialog').showModal()};
$('closeContribution').onclick=()=>$('contributionDialog').close();

entries=clone(INITIAL_MATCHES);for(let e of entries){if(e.beta)ensurePoint(e.beta)}try{let prev=JSON.parse(localStorage.getItem(STORE)||localStorage.getItem('poe2_community_atlas_v6_20261130')||localStorage.getItem(OLD_STORE)||'null');if(prev){entries=prev.entries;manual=prev.manual||{};newNodes=prev.newNodes||[];conflicts=prev.conflicts||[];edgeRecords=prev.edgeRecords||[];nodeDetails=prev.nodeDetails||{};decisions=prev.decisions||[];for(let e of edgeRecords){ensurePoint(e.a);ensurePoint(e.b)}$('author').value=prev.author||'';lang=prev.lang||'en'}}catch{}
image.onload=requestDraw;atlas.onload=requestDraw;image.src=IMG;atlas.src=ATLAS;window.addEventListener('resize',requestDraw);setLanguage(lang);status(t('Sélectionne un mode pour contribuer.','Select a mode to contribute.'));

