---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ec6cb5a6deae00faff6ad68948591e8e92dc19a4c86de09e758c4bb240887111
title: Begränsningar för datakällor för LOD-uttryck (detaljnivå)
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/calculations_calculatedfields_lod_constraints.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/calculations_calculatedfields_lod_constraints.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0108647cb87e1f68788282c82a2148794a51d87db9abf79b107cb0acafae5f8f
description: Understand data source constraints and version limits for Level of Detail expressions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Hoppa till huvudinnehåll](#main-content)

# Begränsningar för datakällor för LOD-uttryck (detaljnivå)

För vissa datakällor är det bara de senaste versionerna som har stöd för LOD-uttryck. Vissa datakällor saknar helt stöd för LOD-uttryck.

Dessutom har vissa datakällor komplexitetsbegränsningar. I Tableau inaktiveras inte beräkningar för dessa databaser, men det kan uppstå frågefel om beräkningarna blir alltför komplexa.

<table class="table--stripes"><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Datakälla</b></td><td class="BodyD-Column1-Body1"><b>Support</b></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Amazon EMR Hadoop Hive</td><td class="BodyD-Column1-Body1">Stöds för Hive 0.13 och senare.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Aster-databas</td><td class="BodyD-Column1-Body1">Stöds för version 4.5 och senare.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Cloudera Hadoop</td><td class="BodyD-Column1-Body2">Stöds för Hive 0.13 och senare.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Cloudera Impala</td><td class="BodyD-Column1-Body1">Stöds för Impala 1.2.2 och senare.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Kuber (flerdimensionella datakällor)</td><td class="BodyD-Column1-Body2">Stöds inte.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">DataStax Enterprise</td><td class="BodyD-Column1-Body1">Stöds inte.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Firebird</td><td class="BodyD-Column1-Body1">Stöds för version 2.0 och senare.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Allmän ODBC</td><td class="BodyD-Column1-Body2">Begränsat. Beror på aktuell datakälla.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Google BigQuery</td><td class="BodyD-Column1-Body1">Stöds för standard-SQL, stöds inte för äldre SQL.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Hortonworks Hadoop Hive</td><td class="BodyD-Column1-Body2"><p>Stöds för Hive 0.13 och senare.</p><p>I version&nbsp;1.1 av Hive är LOD-uttryck som producerar korsdatabaskopplingar inte tillförlitliga.</p><p>Korsdatabaskopplingar inträffar när det inte finns något explicit fält att koppla. För LOD-uttrycket <code>{fixed [Product Type] : sum(sales)}</code> när vyn bara innehåller en dimension [<span class="uicontrol">Sändningstyp</span>], skapas det till exempel en korsdatabaskoppling i Tableau. En korsdatabaskoppling producerar rader som kombinerar alla rader från den första tabellen med alla rader i den andra tabellen.</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">IBM DB2</td><td class="BodyD-Column1-Body2">Stöds för version 8.1 och senare.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">MarkLogic</td><td class="BodyD-Column1-Body1">Stöds för version 7.0 och senare.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Microsoft Access</td><td class="BodyD-Column1-Body2">Stöds inte.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Microsoft Jet-baserade anslutningar (äldre kopplingar för Microsoft Excel, Microsoft Access och text)</td><td class="BodyD-Column1-Body1">Stöds inte.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Microsoft SQL Server</td><td class="BodyD-Column1-Body2">SQL&nbsp;Server 2005 och senare.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">MongoDB</td><td class="BodyD-Column1-Body2">Stöds inte.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">IBM PDA (Netezza)</td><td class="BodyD-Column1-Body2">Stöds för version 7.0 och senare.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Oracle</td><td class="BodyD-Column1-Body1">Stöds för version 9i och senare.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Actian Matrix (ParAccel)</td><td class="BodyD-Column1-Body2">Stöds för version 3.1 och senare.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Pivotal Greenplum</td><td class="BodyD-Column1-Body1">Stöds för version 3.1 och senare.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">PostgreSQL</td><td class="BodyD-Column1-Body2">Stöds för version 7 och senare.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">SAP Sybase IQ</td><td class="BodyD-Column1-Body2">Stöds för version 15.1 och senare.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Splunk</td><td class="BodyD-Column1-Body2">Stöds inte.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Vertica</td><td class="BodyD-Column1-Body1">Stöds för version 6.1 och senare.</td></tr></tbody></table>