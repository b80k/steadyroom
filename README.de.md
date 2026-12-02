# SteadyRoom

![SteadyRoom: ruhiges Raumklima mit Klimaanlagen, die an der falschen Stelle messen](https://raw.githubusercontent.com/b80k/steadyroom/main/docs/images/de/hero.png)

[English](https://github.com/b80k/steadyroom/blob/main/README.md) · **Deutsch**

[![Release](https://img.shields.io/github/v/release/b80k/steadyroom?color=E5488A)](https://github.com/b80k/steadyroom/releases)
[![Home Assistant 2026.10+](https://img.shields.io/badge/Home%20Assistant-2026.10%2B-18BCF2?logo=homeassistant&logoColor=white)](https://www.home-assistant.io/)
[![Validate](https://github.com/b80k/steadyroom/actions/workflows/validate.yml/badge.svg)](https://github.com/b80k/steadyroom/actions/workflows/validate.yml)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-3B82F6)](LICENSE)
[![Spendier mir einen Kaffee](https://img.shields.io/badge/Spendier%20mir%20einen%20Kaffee-PayPal-0070BA?logo=paypal&logoColor=white)](https://www.paypal.com/paypalme/klusekemper)

**SteadyRoom lässt deine Klimaanlage in wenigen langen, gleichmäßigen Läufen arbeiten statt in vielen kurzen.** Es schaltet die Anlage ein, wenn der Raum Wärme oder Kühlung braucht, lässt sie laufen, bis der Raum deine Solltemperatur erreicht hat, und schaltet sie dann ganz ab, bis der Raum sie wieder braucht. Dabei entscheidet es nach einem Temperaturfühler in der Raummitte, nicht nach dem Fühler der Anlage. So bleibt der Raum, wie du ihn haben willst, und dem Kompressor bleiben die häufigen Starts erspart, die ihn verschleißen.

- 🧩 **Eine Entität, kein Automations-Wirrwarr**: funktioniert mit den Standardkarten Thermostat und Kachel, alle Einstellungen auf der Geräteseite.
- 🪶 **Bewusst schlank**: SteadyRoom erledigt genau diese eine Aufgabe. Du wählst deine Anlage und einen Raumfühler, alle anderen Einstellungen haben einen Standardwert.
- 🛡️ **Gefahrlos ausprobieren**: Jedes neue Gerät startet als Probelauf und rührt nichts an, bis du *Anlage steuern* einschaltest.

## Das Problem

![Ein Wandgerät misst in seiner eigenen Warmluft 25,0 °C, während die Raummitte noch 20,4 °C hat](https://raw.githubusercontent.com/b80k/steadyroom/main/docs/images/de/problem.png)

Die meisten Split-Geräte messen die Temperatur an ihrem eigenen Lufteinlass, oben an der Wand, wo sich die warme Luft sammelt, die sie selbst ausblasen. Beim Heizen glauben sie deshalb, der Raum habe das Soll erreicht, lange bevor es dort warm ist, wo du sitzt. Sie regeln herunter, schalten ab und starten ein paar Minuten später wieder: Der Raum bleibt zu kalt, und der Kompressor startet wieder und wieder.

Dieses Takten verschleißt den Kompressor. Der Kompressorhersteller Copeland nennt es eine häufige Ursache für Kompressorausfälle, die selten als solche erkannt wird: Ein Start pumpt oft einen großen Teil des Öls aus dem Kompressor, und ein zu kurzer Lauf endet, bevor das Öl zurück ist ([Bulletin AE17-1262](https://webapps.copeland.com/online-product-information/Publication/LaunchPDF?Index=aeb&PDF=AE17-1262_R2.pdf), englisch). Danfoss schreibt, dass mehr als 12 Starts pro Stunde die Lebensdauer seiner Kompressoren verkürzen, und verlangt Läufe von mindestens zwei Minuten ([Anwendungsrichtlinien H-Serie](https://assets.danfoss.com/documents/latest/581596/AB218186428184en-US1502.pdf), englisch). Panasonic lässt in seinen Split-Geräten jeden neuen Lauf mindestens 30 Sekunden dauern, damit das Öl zurückfließen kann, und nach einem Stopp wartet der Kompressor drei Minuten, bevor er wieder startet ([Servicehandbuch](https://iaq.na.panasonic.com/hubfs/PCI%20-%20Panasonic%20North%20America%20Canada/Resources/Service%20Manual%20-%20RES24SKUA%20%28English%29%20%28PDF%29.pdf?hsLang=en), englisch). Schnelles Takten kostet außerdem Effizienz, das zeigten Messungen für das britische Energieministerium ([DECC 2012](https://www.gov.uk/government/publications/heat-pump-performance-effects-of-cycling), englisch).

SteadyRoom ist genau dagegen gebaut: weniger Starts, längere Läufe.

## Die Lösung

![Raumfühler, SteadyRoom und deine Anlage hintereinander](https://raw.githubusercontent.com/b80k/steadyroom/main/docs/images/de/how-it-works.png)

SteadyRoom setzt ein virtuelles Thermostat auf deine Anlage. Es entscheidet nach dem Raumfühler über Heizen, Kühlen oder Aus. Solange die Anlage läuft, gibt SteadyRoom ihr einen Sollwert über ihrer eigenen Messung (beim Kühlen darunter). So sieht die Anlage einen klaren Bedarf und läuft weiter, statt vorzeitig herunterzuregeln. Sobald der Raum das Soll knapp überschritten hat (beim Kühlen unterschritten), schaltet SteadyRoom die Anlage ab.

Was dir auffallen wird:

- **Ein Lauf endet mit einem echten Aus.** Die Anlage läuft, bis der Raum das Soll knapp überschritten hat, und schaltet dann ab, statt um das Soll herum hoch- und herunterzuregeln.
- **Senkst du das Soll, kann die Anlage sofort ausgehen.** Ist der Raum schon über das neue Soll hinaus, schaltet sie ab und bleibt aus, bis der Raum auf den neuen Startpunkt abgekühlt ist. Das ist gewollt: SteadyRoom entscheidet, wann die Anlage läuft und wann sie ruht, nicht die Anlage.
- **Die Anlage zeigt einen anderen Sollwert.** Ihr Display, ihre Fernbedienung und die App des Herstellers zeigen den Sollwert, den SteadyRoom sendet, zum Beispiel 26 °C, während du 21 °C willst. Deine Solltemperatur ist die am Thermostat von SteadyRoom.

![Schema über sechs Stunden: Ohne SteadyRoom werden die Läufe immer kürzer, und der Raum bleibt unter dem Soll; mit SteadyRoom ist er früher am Soll, danach folgen wenige lange Läufe mit wachsenden Pausen](https://raw.githubusercontent.com/b80k/steadyroom/main/docs/images/de/before-after.png)

*Schematische Darstellung der Wirkung, keine Messung.*

## Was du bekommst

Eine Klima-Entität pro Raum. Leg sie auf die Standardkarte **Thermostat** oder eine **Kachel**, und du hast alles an einem Ort: Raumtemperatur, Soll, Modus (Aus, Heizen, Kühlen, Auto) und was die Anlage gerade tut. Home Assistant zeigt die Modi als *Aus*, *Heizbetrieb*, *Kühlbetrieb* und *Heizen/Kühlen* an. Lüfterstufe, Lamellenstellung (hoch und runter, links und rechts) und die eigenen Presets deiner Anlage, etwa *quiet* oder *powerful*, gibt SteadyRoom an die Anlage weiter, und nahe am Soll kann es auf eines davon wechseln ([Preset nahe am Ziel](#preset-nahe-am-ziel)). SteadyRoom bietet genau das an, was deine Anlage meldet, nicht mehr. Extras, die deine Integration als eigene Entitäten anlegt, etwa einen Schalter für die Luftreinigung, bleiben am Gerät der Anlage. Alle Feineinstellungen liegen als Einstellungen auf der Geräteseite.

| Thermostat- und Kachelkarte | Geräteseite |
|---|---|
| ![SteadyRoom auf der Standard-Thermostatkarte, heizt auf 21,0 °C bei 20,4 °C im Raum, und auf Kachelkarten neben der Raummitte mit 20,4 °C und dem Wandgerät mit 25 °C](https://raw.githubusercontent.com/b80k/steadyroom/main/docs/images/cards.png) | ![Geräteseite von SteadyRoom mit ihren Einstellungen](https://raw.githubusercontent.com/b80k/steadyroom/main/docs/images/device-settings.png) |

Die Kacheln zeigen den Unterschied auf einen Blick: Die Raummitte hat 20,4 °C, während das Wandgerät glaubt, es sei schon 25 °C warm.

SteadyRoom ersetzt, wofür man sonst eine Automation und eine Handvoll Helfer braucht: einen Helfer für das Soll, eine Modusauswahl, einen Schalter für den Zeitplan und vier Zeit-Helfer.

## Loslegen

### Was du brauchst

- Home Assistant 2026.10 oder neuer, eingestellt auf Celsius. Grenzen und Standardwerte von SteadyRoom sind Celsius-Werte; Installationen in Fahrenheit werden noch nicht unterstützt.
- Deine Anlage als Klima-Entität, die ihre eigene Ist-Temperatur meldet und Heizen, Kühlen, Aus und eine Solltemperatur annimmt.
- Einen Temperaturfühler im Raum: eine Sensor-Entität mit der Geräteklasse *Temperatur*. Das Einrichtungsformular bietet nur solche an.
- Optional: Tür- und Fensterkontakte (binäre Sensoren) und einen *Zeitplan*-Helfer.

SteadyRoom ist täglich mit zwei Panasonic-Anlagen im Einsatz, angebunden über die Integration Panasonic Comfort Cloud. Andere Marken sollten funktionieren, wenn ihre Klima-Entität die Punkte oben erfüllt. Die Oberfläche gibt es auf Englisch und Deutsch.

### Installieren

[![SteadyRoom im Marketplace deines Home Assistant öffnen](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=b80k&repository=steadyroom&category=integration)

1. Öffne in Home Assistant **Einstellungen → Marketplace** und suche nach **SteadyRoom**, oder nutze den Knopf oben. Beim ersten Öffnen bittet dich der Marketplace, seinen Hinweis zu Community-Projekten zu bestätigen.
2. Öffne **SteadyRoom**, wähle **Installieren** und bestätige. Home Assistant installiert es und öffnet sofort das Einrichtungsformular.
3. Fülle die Felder der Einrichtung aus, die unten beschrieben sind: Klimaanlage und Raumtemperatur-Fühler sind Pflicht, der Rest ist optional.
4. Ein neues Gerät startet als Probelauf: **Anlage steuern** ist aus und kein Modus gewählt, es rührt also noch nichts an deiner Anlage an. Öffne das neue Thermostat, zum Beispiel über seine Geräteseite unter *Steuerelemente*, und wähle einen Modus. Wähle dann im selben Dialog **⋮ → Details**: Unter *Attribute* zeigen **Gewünschter Modus** und **Gewünschter Sollwert**, was SteadyRoom senden würde. Vergleiche das mit dem, was deine Anlage tut, und schalte dann **Anlage steuern** ein (Geräteseite, *Konfiguration*), damit SteadyRoom übernimmt.

Der Marketplace ist ab 2026.11 in Home Assistant eingebaut. Unter 2026.10 findest du SteadyRoom in HACS und lädst es dort herunter.

Ohne Marketplace oder HACS: Lade den Quellcode des [neuesten Release](https://github.com/b80k/steadyroom/releases/latest) herunter und kopiere den Ordner `custom_components/steadyroom` in den Ordner `custom_components` deiner Home-Assistant-Konfiguration.

Starte Home Assistant danach in beiden Fällen neu und füge SteadyRoom unter **Einstellungen → Geräte & Dienste → Integration hinzufügen → SteadyRoom** hinzu. Auf demselben Weg legst du später einen weiteren Raum an.

Zum Aktualisieren installierst du die neue Version, die der Marketplace anbietet, oder kopierst den Ordner erneut, und startest neu. Zum Entfernen löschst du die Einträge von SteadyRoom unter **Einstellungen → Geräte & Dienste** und deinstallierst es dann. Beim Entfernen sendet SteadyRoom nichts: Die Anlage behält den Modus und den Sollwert, die sie zuletzt hatte.

### Felder der Einrichtung

Diese Felder füllst du beim Hinzufügen von SteadyRoom aus. Um sie später zu ändern, öffne die Integration und wähle **Konfigurieren**.

| Feld | Was du einträgst | Was es bewirkt |
|---|---|---|
| **Name** | Ein Name für den Raum, z. B. `Wohnzimmer`. | Benennt das neue Thermostat-Gerät und seine Entitäten. |
| **Klimaanlage** (Pflicht) | Die Klima-Entität deines Split-Geräts oder deiner Wärmepumpe, wie sie deren eigene Integration bereitstellt. Sie muss ihre Ist-Temperatur melden. | SteadyRoom sendet Modus und Sollwert an diese Entität und liest dort die Temperatur der Anlage. |
| **Raumtemperatur-Fühler** (Pflicht) | Ein Temperaturfühler in der Raummitte, auf Sitzhöhe, abseits vom Luftstrom der Anlage, von Sonne und Heizkörpern. | Jede Entscheidung fällt nach diesem Wert. |
| **Ersatzfühler** | Optional: ein zweiter Temperaturfühler im selben Raum. | Wird genutzt, solange der Raumfühler nicht verfügbar ist. Liefert keiner der beiden Fühler einen Wert, startet SteadyRoom die Anlage nicht. |
| **Tür- und Fensterkontakte** | Optional: die binären Sensoren der Türen und Fenster dieses Raums. Versorgt die Anlage über eine offene Tür auch einen Nachbarraum, nimm dessen Türen und Fenster dazu. | Steht einer länger offen als **Tür · Verzögerung beim Öffnen**, schaltet die Anlage ab. |
| **Kontakte melden geschlossen als an** | Nur einschalten, wenn deine Kontakte im geschlossenen Zustand `on` sind, wie viele Loxone- oder KNX-Eingänge. Übliche Türsensoren sind bei offener Tür `on`: dann aus lassen. | Kehrt die Auswertung der Kontakte um. |
| **Zeitplan** | Optional: ein *Zeitplan*-Helfer von Home Assistant mit den Zeiten, in denen der Raum geheizt oder gekühlt werden soll. | Außerhalb seiner Blöcke bleibt die Anlage aus. Leer lassen, um rund um die Uhr zu regeln. |

## So entscheidet SteadyRoom

| Modus | Startet | Endet |
|---|---|---|
| Kühlen | Raum ≥ Soll + 0,2 K | Raum ≤ Soll − 0,2 K |
| Auto | Heizen bei Raum ≤ Soll − 0,5 K, Kühlen bei Raum ≥ Soll + 0,5 K | Heizen bei Raum ≥ Soll + 0,2 K, Kühlen bei Raum ≤ Soll − 0,2 K |
| Heizen | Raum ≤ Soll − 0,2 K | Raum ≥ Soll + 0,2 K |

Jeder Wert ist der Schaltpunkt selbst: Bei einem Soll von 20,0 °C startet das Heizen bei 19,8 °C und endet bei 20,2 °C, das Band ist also auf beiden Seiten gleich. Zwischen Start und Ende macht die Anlage weiter, was sie gerade tut (Hysterese). In **Auto**, dem Modus, den Home Assistant *Heizen/Kühlen* nennt, wechselt eine laufende Anlage nie direkt in die Gegenrichtung: Sie schaltet erst ab, und die Gegenrichtung bleibt nach dem Ende eines Laufs 15 Minuten gesperrt. Das verhindert ein Pingpong zwischen Heizen und Kühlen um das Soll.

Die Grafik zeigt Kühlen, Auto und Heizen nebeneinander. Die Raumtemperatur läuft die linke Achse hinauf, Kühlen kommt also von oben zum Soll, Heizen von unten. Jede gestrichelte Linie ist ein Schaltpunkt, gefärbt nach ihrer Richtung und beschriftet mit ihrer Bedingung; die Kurve zeigt den Offset, den die Anlage auf dem Weg bekommt.

![Drei Spalten Kühlen, Auto und Heizen mit Raum minus Soll auf der senkrechten und dem gesendeten Offset auf der waagrechten Achse; gestrichelte blaue und orange Linien markieren die Start- und Endpunkte](https://raw.githubusercontent.com/b80k/steadyroom/main/docs/images/de/decision-map.png)

## Der Sollwert an der Anlage

Der Sollwert ist die eigene Messung der Anlage plus ein Offset (beim Kühlen minus). Der Offset hängt davon ab, wie weit der Raum vom Soll entfernt ist, d, und von drei Einstellungen:

- bis zum **Offset · Knickpunkt** (0,5 K) ist der Offset d selbst,
- jenseits des Knickpunkts wächst er quadratisch: d + **Offset · Wachstumsfaktor** · (d − Knickpunkt)², standardmäßig 0,5 · (d − 0,5)²,
- das Ergebnis wird auf die Schrittweite der Anlage aufgerundet (meist 0,5 K) und fällt nie unter **Offset · Mindestwert** (0,5 K).

![Raumtemperatur unter dem Soll auf der senkrechten, gesendeter Offset auf der waagrechten Achse: links Offset · Mindestwert, Offset · Knickpunkt und das Band von Preset · Abstand, rechts die Wachstumsfaktoren 0, 0,5 und 1 im Vergleich](https://raw.githubusercontent.com/b80k/steadyroom/main/docs/images/de/offset-curve.png)

Das linke Feld zeigt die Standardkurve beim Heizen; Kühlen ist ihr Spiegelbild. Nahe am Soll liegt der Offset auf dem Mindestwert, und mit **Offset · Mindestwert** 0 fällt er auf 0, sobald der Raum das Soll erreicht: Die Anlage soll dann nur noch ihre eigene Messung halten, bis der Lauf endet. Das rosa Band zeigt, wo **Preset · nahe am Ziel** gilt. Das rechte Feld zeigt, was **Offset · Wachstumsfaktor** weit weg vom Soll bewirkt.

Mit den Standardwerten ergibt das:

| Raum unter dem Soll um | Offset |
|---|---|
| ≤ 0,50 K | 0,5 K |
| ≤ 0,91 K | 1,0 K |
| ≤ 1,23 K | 1,5 K |
| ≤ 1,50 K | 2,0 K |
| ≤ 1,73 K | 2,5 K |
| 2,50 K | 4,5 K |

Der Offset selbst hat keine Obergrenze; begrenzt wird nur der fertige Sollwert (standardmäßig 16–30 °C). Ein neuer Sollwert geht erst raus, wenn er sich um mindestens einen halben Schritt vom bisherigen unterscheidet, damit die Anlage nicht mit Befehlen überschüttet wird.

## Türen, Fenster und Zeitplan

- **Kontakte**: Steht ein Kontakt 60 s offen, schaltet die Anlage ab. Solange ein Kontakt offen ist, startet eine stehende Anlage nicht. Sind alle Kontakte 15 s geschlossen, nimmt die Anlage die Richtung wieder auf, die sie vorher hatte. Melden deine Kontakte *geschlossen* als `on`, setze den Haken für die Umkehrung. Ein Kontakt, der `unavailable` oder `unknown` ist, zählt als geschlossen, damit ein Sensor mit leerer Batterie deine Anlage nicht dauerhaft ausschaltet.
- **Zeitplan**: Wähle einen *Zeitplan*-Helfer von Home Assistant. Außerhalb seiner Blöcke bleibt die Anlage aus. Ohne Zeitplan ist SteadyRoom immer aktiv. Wird der Zeitplan `unavailable` oder `unknown` oder verschwindet er, behält SteadyRoom seine letzte Antwort (innerhalb, wenn es nie eine hatte), statt die Anlage abzuschalten.

## Fernbedienung und Hersteller-App

Solange **Anlage steuern** an ist, gehören Modus und Sollwert SteadyRoom. Was Fernbedienung, Hersteller-App oder eine andere Automation daran ändern, stellt SteadyRoom zurück, sobald die Anlage es meldet: Ein geänderter Sollwert wird ersetzt, und eine Anlage in *Entfeuchtung* oder *Nur Lüftung* wird auf Aus, Heizen oder Kühlen zurückgestellt, je nachdem, was SteadyRoom gerade will. Nur Ein- und Ausschalten von Hand innerhalb des Bands bleibt bis zum nächsten Schaltpunkt bestehen: Eine Anlage, die in einer vom Modus erlaubten Richtung gestartet wurde, läuft bis zu ihrem Endpunkt, eine gestoppte Anlage ruht bis zu ihrem Startpunkt.

Um *Entfeuchtung* oder *Nur Lüftung* zu nutzen oder die Anlage von Hand zu fahren, schalte **Anlage steuern** aus. Lüfterstufe und Lamellenstellung bleiben, wie du sie eingestellt hast; ebenso das Preset, es sei denn, du hast unter [Preset nahe am Ziel](#preset-nahe-am-ziel) eines gewählt.

## Robust gebaut

- Ist der Raumfühler nicht verfügbar, nutzt SteadyRoom den Ersatzfühler; fehlen beide, startet es weder Heizen noch Kühlen und sagt das auch. Eine Anlage, die schon läuft, behält dann ihren letzten Sollwert und regelt nach ihrer eigenen Messung, bis wieder ein Fühler da ist. Abschalten (Modus Aus, offene Tür, Ende des Zeitplans) geht immer raus, mit oder ohne Fühler. Ist **Fühler · maximales Alter** gesetzt, zählt ein Fühler, der so lange nichts gemeldet hat, ebenfalls als nicht verfügbar.
- Kommt die Anlage nach einem Verbindungsverlust zurück, sendet SteadyRoom 30 s lang nichts und schickt dann Modus und Sollwert erneut. Über die Cloud angebundene Anlagen laufen sonst mit einem Befehl weiter, den sie verpasst haben. Die Rückkehr aus `unavailable` zählt nie als Ende eines Laufs und startet daher keine Auto-Sperre.
- Einen Befehl, den die Anlage ablehnt, versucht SteadyRoom nach 30 s erneut. `sent_setpoint` zeigt nur Sollwerte, die die Anlage angenommen hat.
- Bevor Home Assistant fertig gestartet ist, sendet SteadyRoom nichts.
- Hält Home Assistant selbst an, behält die Anlage ebenfalls den letzten Modus und Sollwert, den sie bekommen hat, und regelt nach ihrer eigenen Messung, wie eine Anlage ohne SteadyRoom. **Anlage · kleinster Sollwert** und **Anlage · größter Sollwert** begrenzen diesen Sollwert.
- Modus, Soll, letzte Richtung und die Sperre überstehen Neustarts.
- SteadyRoom sendet Befehle nur an die Anlage, die du ausgewählt hast. Benennst du die Anlage, einen Fühler, einen Kontakt oder den Zeitplan um, folgt SteadyRoom der neuen Entity-ID. Wird die Entität der Anlage entfernt, hört SteadyRoom auf zu senden und steuert nie eine andere Entität an, die später die alte ID übernimmt; wähle die Anlage dann unter **Konfigurieren** neu aus.

## Einstellungen

Alle Feineinstellungen sind Zahlen-Entitäten auf der Geräteseite von SteadyRoom; **Preset · nahe am Ziel** ist eine Auswahl. Änderungen wirken sofort. Jeder Name beginnt mit seiner Gruppe, deshalb listet die Seite sie gruppenweise. Der Schalter **Anlage steuern** steht zwischen ihnen; er ist unter [Probelauf](#probelauf-anlage-steuern) erklärt. Die Standardwerte stammen von zwei Panasonic-Anlagen und sind ein Ausgangspunkt; ändere einen Wert nach dem anderen und beobachte einen Tag lang, bevor du den nächsten änderst.

⚙️ markiert Feineinstellungen. Sie starten deaktiviert, deshalb fasst die Geräteseite sie unter den deaktivierten Entitäten zusammen und hält die Liste kurz. Solange sie deaktiviert sind, behalten sie ihren Standardwert. Um eine zu ändern, öffne sie dort und aktiviere sie; Home Assistant lädt SteadyRoom nach etwa 30 Sekunden neu.

### Heizen und Kühlen

| Einstellung | Eingabe | Standard | Was sie bewirkt |
|---|---|---|---|
| **Heizen · startet unter Soll** | 0–5 K | 0,2 K | Das Heizen startet, sobald der Raum so weit unter dem Soll liegt. |
| **Heizen · endet über Soll** | 0–5 K | 0,2 K | Das Heizen endet, sobald der Raum so weit über dem Soll liegt. |
| **Kühlen · startet über Soll** | 0–5 K | 0,2 K | Das Kühlen startet, sobald der Raum so weit über dem Soll liegt. |
| **Kühlen · endet unter Soll** | 0–5 K | 0,2 K | Das Kühlen endet, sobald der Raum so weit unter dem Soll liegt. |

Start und Ende bilden zusammen das Band um das Soll, in dem die Anlage weitermacht, was sie gerade tut. Ein breiteres Band bedeutet weniger Starts und einen Raum, der etwas mehr schwankt; ein schmaleres Band hält das Soll enger, mit mehr Starts.

### Auto

| Einstellung | Eingabe | Standard | Was sie bewirkt |
|---|---|---|---|
| **Auto · Startabstand** | 0–5 K | 0,5 K | Eine stehende Anlage startet das Heizen so weit unter dem Soll oder das Kühlen so weit darüber. |
| **Auto · Endabstand** | 0–5 K | 0,2 K | Eine laufende Anlage endet so weit jenseits des Solls: beim Heizen darüber, beim Kühlen darunter. |
| **Auto · Sperrzeit der Gegenrichtung** | 0–240 min | 15 min | Nach dem Ende eines Laufs darf die Gegenrichtung so lange nicht starten. 0 schaltet die Sperre ab. |

Halte den Startabstand größer als den Endabstand. Sonst liegt der Punkt, an dem das Heizen endet, schon jenseits des Punkts, an dem das Kühlen startet, und nur die Sperre hält die Anlage davon ab, hin und her zu wechseln.

### Türen

| Einstellung | Eingabe | Standard | Was sie bewirkt |
|---|---|---|---|
| **Tür · Verzögerung beim Öffnen** | 0–3600 s | 60 s | So lange muss eine Tür oder ein Fenster offen stehen, bevor die Anlage abschaltet. Ein kurzer Schritt nach draußen hält sie nicht an; 0 schaltet sofort ab. |
| **Tür · Verzögerung beim Schließen** | 0–3600 s | 15 s | So lange müssen alle Türen und Fenster geschlossen sein, bevor die Anlage die Richtung wieder aufnimmt, die sie hatte. |

Diese beiden wirken nur, wenn du bei der Einrichtung Kontakte ausgewählt hast.

### Offset

| Einstellung | Eingabe | Standard | Was sie bewirkt |
|---|---|---|---|
| **Offset · Mindestwert** | 0–10 K | 0,5 K | Siehe [die Grafik](#der-sollwert-an-der-anlage). Der kleinste Offset, der während eines Laufs auf die eigene Messung der Anlage kommt. Regelt die Anlage kurz vor dem Soll trotzdem herunter oder schaltet sich selbst ab, erhöhe ihn; schießt der Raum über das Soll hinaus, senke ihn. |
| **Offset · Knickpunkt** ⚙️ | 0–10 K | 0,5 K | Bis zu diesem Abstand vom Soll entspricht der Offset dem Abstand, aufgerundet auf die Schrittweite der Anlage und nie unter dem Mindestwert. Darüber hinaus wächst der Offset schneller als der Abstand. |
| **Offset · Wachstumsfaktor** ⚙️ | 0–10 | 0,5 | Wie viel schneller er jenseits des Knickpunkts wächst: Offset = d + Faktor · (d − Knickpunkt)². Erhöhe ihn, um von weit unter dem Soll schneller aufzuholen, etwa nach einer kalten Nacht; mit 0 folgt der Offset dem Abstand. |

### Preset nahe am Ziel

Nur nützlich, wenn deine Anlage Presets hat, etwa *quiet* bei vielen Panasonic-Anlagen (in der Auswahl *Leise*); ohne Presets bietet die Auswahl nur *Aus*. Ein leises Preset hält einen Lauf sanft, wenn der Raum fast am Ziel ist, während ein Start aus großem Abstand trotzdem volle Leistung bekommt.

| Einstellung | Eingabe | Standard | Was sie bewirkt |
|---|---|---|---|
| **Preset · nahe am Ziel** | *Aus* oder eines der Presets deiner Anlage | *Aus* | *Aus* überlässt das Preset dir. Mit gewähltem Preset sendet SteadyRoom es, sobald der Raum höchstens **Preset · Abstand** vom Soll entfernt ist, zu Beginn eines Laufs oder währenddessen, und behält es bis zum Ende des Laufs. Ein Lauf, der weiter entfernt startet, läuft ohne Preset (*none*), wenn deine Anlage das anbietet. |
| **Preset · Abstand** | 0–5 K | 0,3 K | Wie nah der Raum am Soll sein muss, damit das Preset nahe am Ziel gilt. In Heizen und Kühlen liegt ein Start, kurz nachdem der Raum das Band verlassen hat, so nah (standardmäßig 0,2 K) und läuft von Beginn an mit dem Preset. Ein Start in Auto liegt 0,5 K entfernt: Er beginnt ohne das Preset und wechselt bei diesem Abstand dazu. |

Das rosa Band in der [Offset-Grafik](#der-sollwert-an-der-anlage) zeigt, wo das Preset gilt. Solange hier ein Preset gewählt ist, setzt SteadyRoom das Preset der Anlage zu Beginn jedes Laufs. Änderst du das Preset während eines Laufs von Hand, lässt SteadyRoom deine Wahl bis zum Ende dieses Laufs stehen.

### Anlage und Fühler

| Einstellung | Eingabe | Standard | Was sie bewirkt |
|---|---|---|---|
| **Anlage · kleinster Sollwert** ⚙️ | 7–35 °C | 16 °C | SteadyRoom sendet nie einen niedrigeren Sollwert. Stell ihn auf den kleinsten Wert, den deine Anlage annimmt. |
| **Anlage · größter Sollwert** ⚙️ | 7–35 °C | 30 °C | SteadyRoom sendet nie einen höheren Sollwert. Stell ihn auf den größten Wert, den deine Anlage annimmt. Der kleinste darf nicht über dem größten liegen; einen solchen Wert lehnt SteadyRoom ab. |
| **Fühler · maximales Alter** ⚙️ | 0–1440 min | 0 min | Ein Raumfühler, der so lange nichts gemeldet hat, zählt als nicht verfügbar. Nutze das nur bei Fühlern, die in festen Abständen melden, und wähle deutlich mehr als diesen Abstand, z. B. 30 min bei einem Fühler, der alle 5 min meldet. Viele Batteriefühler melden nur, wenn sich der Wert ändert: Lass dort 0 (keine Grenze). |

Um Anlage, Fühler, Kontakte oder Zeitplan später zu ändern, nutze **Konfigurieren** an der Integration.

### Probelauf: Anlage steuern

Jedes neue Gerät startet mit ausgeschaltetem Schalter **Anlage steuern**; schalte ihn ein, damit SteadyRoom übernimmt. Solange er aus ist, entscheidet SteadyRoom wie gewohnt, sendet aber nichts an die Anlage; die Attribute **Gewünschter Modus** und **Gewünschter Sollwert** zeigen, was es tun würde (siehe [Diagnose](#diagnose)). So kannst du es ein paar Tage mit einer bestehenden Automation vergleichen. Die Auto-Sperre folgt dem, was die echte Anlage tut. Schaltest du ihn ein, übernimmt SteadyRoom und sendet sofort Modus und Sollwert. Die Schalterstellung wird mit der Konfiguration des Geräts gespeichert und übersteht einen Absturz.

Lüfterstufe, Lamellenstellung und Presets gehen auch während eines Probelaufs an die Anlage: Es sind deine eigenen Befehle, nicht Entscheidungen von SteadyRoom.

Bis du zum ersten Mal einen Modus wählst, sendet SteadyRoom gar nichts, auch nicht mit eingeschaltetem **Anlage steuern** (`reason: not_configured`).

Ein Update von 0.1.2 oder älter ersetzt den früheren Schalter *Nur beobachten* durch **Anlage steuern** und behält die Bedeutung bei: Ein Raum, der nur beobachtet hat, bleibt im Probelauf, ein gesteuerter Raum bleibt gesteuert.

## Diagnose

Das Thermostat erklärt jede Entscheidung in seinen Attributen. Öffne es und wähle **⋮ → Details**, um sie zu sehen; Templates und Automationen nutzen die Namen in der zweiten Spalte.

| Attribut | In Templates | Was es dir sagt |
|---|---|---|
| Grund | `reason` | Warum die Anlage läuft oder ruht, siehe nächste Tabelle. |
| Abstand zum Soll | `distance` | Soll minus Raumtemperatur in K: positiv, solange der Raum zu kalt ist. |
| Offset | `offset` | Der verwendete Offset, beim Kühlen negativ. |
| Sollwert an der Anlage | `sent_setpoint` | Der Sollwert, den die Anlage im aktuellen Lauf zuletzt angenommen hat. |
| Gewünschter Modus, Gewünschter Sollwert | `would_hvac_mode`, `would_setpoint` | Die Entscheidung selbst. Während eines Probelaufs steht sie nur hier. |
| Steuert die Anlage | `controls_unit` | Die Stellung des Schalters **Anlage steuern**. |
| Letzte Richtung, Letzter Lauf beendet | `last_direction`, `run_ended_at` | Der letzte Heiz- oder Kühllauf der Anlage. |
| Gesperrte Richtung, Gesperrt bis | `locked_direction`, `lock_until` | Die Auto-Sperre. |

| Grund | In Templates | Bedeutung |
|---|---|---|
| Nicht eingerichtet: Modus wählen | `not_configured` | Es ist noch kein Modus gewählt. SteadyRoom sendet nichts. |
| Modus aus | `off_mode` | Modus **Aus**: Die Anlage bleibt aus. |
| Raum im Band | `in_band` | Kein Bedarf: Der Raum liegt im Band oder schon jenseits des Solls. |
| Heizt, Kühlt | `heating`, `cooling` | SteadyRoom will, dass die Anlage heizt oder kühlt. |
| Tür oder Fenster offen | `door_open` | Ein Kontakt ist länger offen als **Tür · Verzögerung beim Öffnen**, oder die Kontakte waren für einen Start noch nicht lange genug geschlossen. |
| Außerhalb des Zeitplans | `outside_schedule` | Außerhalb der Blöcke des Zeitplans: Die Anlage bleibt aus. |
| Gegenrichtung gesperrt | `locked` | Auto würde die andere Richtung starten, aber die Sperre nach dem letzten Lauf gilt noch. |
| Raumtemperatur fehlt | `sensor_missing` | Weder Raumfühler noch Ersatzfühler liefern einen Wert. |
| Klimaanlage nicht verfügbar | `unit_unavailable` | Die Anlage ist nicht verfügbar oder wurde entfernt, oder sie meldet ihre eigene Temperatur nicht. |

## Nicht enthalten

SteadyRoom berechnet die Raumtemperatur nicht aus mehreren Fühlern, steuert keine Heizkörperventile oder Relais und hat weder eine Anwesenheitserkennung noch eigene Presets: Die Presets, die du siehst, sind die deiner Anlage. Ein Preset der Anlage, das ihren eigenen Sollwert ändert, etwa *eco* oder *away* bei manchen Anlagen, wird vom nächsten Sollwert überschrieben, den SteadyRoom sendet; wähle ein solches Preset für **Preset · nahe am Ziel** nur, wenn deine Anlage den Sollwert von SteadyRoom beibehält. Als Eingang taugt jeder Temperaturfühler, dem du vertraust.

## Rückmeldungen

Fehler, Fragen und Berichte zu anderen Marken sind in den [Issues](https://github.com/b80k/steadyroom/issues) willkommen.

## Danke sagen

SteadyRoom ist ein Hobbyprojekt und Open Source: Jeder kann es kostenlos nutzen. Wenn es dir gefällt und du meine Arbeit unterstützen möchtest, kannst du mir gern [einen Kaffee spendieren](https://www.paypal.com/paypalme/klusekemper). Das ist völlig freiwillig.

[![Spendier mir einen Kaffee über PayPal](https://img.shields.io/badge/Spendier%20mir%20einen%20Kaffee-PayPal-0070BA?logo=paypal&logoColor=white)](https://www.paypal.com/paypalme/klusekemper)
