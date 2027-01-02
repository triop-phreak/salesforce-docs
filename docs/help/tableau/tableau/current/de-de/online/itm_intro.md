---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04b0e167158363b6d7953a73cd6362937027c1deef87c07176c333acd5013771
title: Über Advanced Management
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/itm_intro.md
canonical_url: https://help.tableau.com/current/online/de-de/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5f622cf1ead1ee5c185e8e29a2249ebf6cf010233c51e97ad7cb4fb0db11e55a
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Über Tableau Advanced Management in Tableau Cloud

**Wichtig:** Ab dem 16. September 2024 ist Advanced Management nicht mehr als unabhängige Add-on-Option verfügbar. Advanced Management-Funktionen sind nur verfügbar, wenn Sie Advanced Management zuvor erworben haben oder wenn Sie bestimmte Lizenzeditionen kaufen: Tableau Enterprise, Tableau Cloud+ oder Tableau+ Bundle (Tableau Cloud verfügbar), oder Tableau Enterprise oder Tableau Server+ (Tableau Server verfügbar).

Tableau Advanced Management ist eine Sammlung von Funktionen, die entwickelt wurden, um eine besserte Sicherheit, Verwaltbarkeit und Skalierbarkeit für Ihre Tableau Cloud\-Bereitstellung zu bieten.

## Advanced Management\-Lizenzierung

Advanced Management wird pro Bereitstellung in Tableau Cloud als Teil von Tableau Enterprise, Tableau Cloud+ oder Tableau+ Bundle lizenziert.

- Advanced Management kann nur mit einer Tableau Cloud\-Bereitstellung verwendet werden. Weitere Informationen zum Kauf von Advanced Management für eine vorhandene Tableau Cloud\-Bereitstellung erhalten Sie von Ihrem Kundenbetreuer.
- Wenn Advanced Management entfernt oder für Ihre Bereitstellung deaktiviert wird, können Sie die Features von Advanced Management nicht mehr nutzen.

## Funktionstabelle

In der folgende Tabelle sind die enthaltenen Features aufgeführt, die mit Advanced Management inkludiert sind:

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><thead><tr><th>Funktion</th><th>Beschreibung</th><th>Voraussetzungen für die Nutzung des Features</th></tr></thead><tbody><tr><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> bietet eine einfache Möglichkeit, Inhalte zwischen Tableau-Projekten in Ihrer <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span>-Bereitstellung zu kopieren oder zu migrieren.<p>Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/online/de-de/cmt-intro.htm" class="xref">Über Content Migration Tool von Tableau</a>.</p></td><td><ul><li>Das <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> muss auf einer Version von Microsoft Windows installiert werden, die .NET&nbsp;4.6.1 (Windows&nbsp;7 oder höher, Windows Server&nbsp;2008&nbsp;R2 oder höher) unterstützt.</li></ul></td></tr><tr><td>Aktivitätsprotokoll</td><td>Das Aktivitätsprotokoll zeichnet Ereignisse auf Mandanten- und Site-Ebene auf, damit sie weiter überprüft und analysiert werden können. Der Zugriff auf die Protokolldaten erfolgt je nach zu überprüfendem Ereignis über die TCM REST-API (Tableau Cloud Manager) oder Amazon Simple Storage Service (S3). Die Daten werden in weniger als 15&nbsp;Minuten aktualisiert und können bis zu 365&nbsp;Tage aufbewahrt werden.<p>Weitere Information dazu finden Sie unter <a href="https://help.tableau.com/current/online/de-de/activity_log_overview.htm" class="xref">Aktivitätsprotokoll</a>.</p></td><td><ul><li><p>TCM REST-API: Erfordert einen Tableau-Benutzer mit einer Cloud-Administratorrolle und einen Client, der API-Aufrufe tätigen kann. Weitere Informationen finden Sie in der <a href="https://help.tableau.com/current/api/cloud-manager/de-de/index.html" target="_blank">Übersicht zur TCM REST-API</a>.</p></li><li><p>Amazon S3: Erfordert ein AWS-Konto (Amazon Web Services), einen Amazon S3-Bucket zum Empfangen von Daten und einen AWS Key Management Service-Schlüssel. Weitere Information finden Sie unter <a href="https://help.tableau.com/current/online/de-de/activity_log_setup.htm" class="xref">Einrichten des Aktivitätsprotokolls</a>.</p></li></ul></td></tr><tr><td>"Erkenntnisse für Admins"-Datenaufbewahrung</td><td>"Erkenntnisse für Admins"-Datenquellen bewahren Site-Daten für bis zu 365 Tage auf.<p>Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/online/de-de/adminview_insights.htm" class="xref">Verwenden von „Erkenntnisse für Admins“ für das Erstellen benutzerdefinierter Ansichten</a>.</p></td><td>&nbsp;</td></tr><tr><td>Vom Kunden verwaltete Verschlüsselungsschlüssel</td><td>Kundenverwaltete Verschlüsselungsschlüssel bieten Ihnen ein zusätzliches Maß an Sicherheit, da Sie Ihre Datenextrakte vor Ort mit einem kundenverwalteten, Site-spezifischen Schlüssel verschlüsseln können. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/online/de-de/to_customer_managed_encryption_keys.htm" class="xref">Vom Kunden verwaltete Verschlüsselungsschlüssel</a>.</td><td>&nbsp;</td></tr><tr><td>Erhöhte Site-Kapazität</td><td>Mit <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> erhalten Sie die folgenden Kapazitätserweiterungen für Ihre lizenzierten Sites:<ul><li>Speicher von bis zu 5 Terabyte (TB)</li><li>Empfohlene Dateigröße von 25 Gigabyte (GB)</li></ul><p>Weitere Informationen zu Site-Kapazitäten finden Sie unter <a href="https://help.tableau.com/current/online/de-de/to_site_capacity.htm" class="xref">Kapazität von Tableau Cloud</a>.</p></td><td>&nbsp;</td></tr></tbody></table>

## Andere Artikel in diesem Abschnitt