---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d984e9bb28feb3b395101d22983d8aea651389f3898b6ceef60c224a2333d2f
title: Ausführen von initialen SQL-Befehlen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/connect_basic_initialsql.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/connect_basic_initialsql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 83a14666d1d58c5cd699f0335ecdb7f7e399b43f3f8f443113e1d334c3b72b48
description: Run an initial SQL command when connecting to a database, including parameters and deferred execution.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Ausführen von initialen SQL-Befehlen

**Hinweis**: Ab Version 2019.2.2 unterstützt Tableau Prep Builder die Verwendung von initialen SQL-Befehlen, allerdings noch nicht alle Optionen, die von Tableau Desktop unterstützt werden. Informationen zur Verwendung von initialen SQL-Befehlen mit Tableau Prep Builder finden Sie unter [Verwenden von initialen SQL-Befehlen zum Abfragen Ihrer Verbindungen](https://help.tableau.com/current/prep/de-de/prep_connect.htm#initial_SQL) in der Tableau Prep Builder Salesforce-Hilfe.

Wenn Sie eine Verbindung zu bestimmten Datenbanken herstellen, können Sie einen initialen SQL-Befehl angeben, der beim Herstellen der Verbindung zur Datenbank ausgeführt wird, zum Beispiel bei jedem Öffnen der Arbeitsmappe, Aktualisieren eines Extrakts, Anmelden bei Tableau Server oder Veröffentlichen in Tableau Server.

**Hinweis:** Das anfängliche SQL unterscheidet sich von einer benutzerdefinierten SQL-Verbindung.Eine benutzerdefinierte SQL-Verbindung definiert eine Beziehung (oder Tabelle), für die Abfragen ausgeführt werden.Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/current/pro/desktop/de-de/customsql.htm).

Mit diesem Befehlen können Sie Folgendes tun:

- Temporäre Tabellen einrichten, die während der Sitzung verwendet werden.
- Benutzerdefinierte Datenumgebung einrichten.

Sie haben die Möglichkeit, einen SQL-Anfangsdatenbefehl im Dialogfeld "Serververbindung" oder auf der Seite "Datenquelle" hinzuzufügen.

Hinweis: Wenn Ihre Datenquelle die Ausführung einer SQL-Anfangsanweisung unterstützt, wird der Link SQL-Anfangsdaten in der unteren linken Ecke des Dialogfelds "Serververbindung" angezeigt.Informationen zu Ihren Datenquellen finden Sie unter [Unterstützte Connectoren](https://help.tableau.com/current/pro/desktop/de-de/exampleconnections_overview.htm).

## So verwenden Sie SQL-Anfangsdaten

1. Klicken Sie im Dialogfeld "Serververbindung" auf SQL-Anfangsdaten,oder wählen Sie auf der Seite "Datenquelle" Daten > SQL-Anfangsdaten oder Daten > Abfragenverbund und SQL-Anfangsdaten aus, abhängig von der Datenbank, zu der Sie eine Verbindung herstellen.
2. Geben Sie den SQL-Befehl in das Dialogfeld SQL-Anfangsdaten ein.Über das Dropdown-Menü Einfügen können Sie Parameter an eine Datenquelle weitergeben.
    
    ![Anfängliches SQL-Setup mit einem Textfeld zur Eingabe von SQL-Anweisungen.](/tableau/current/de-de/public/desktop/de-de/Img/connect_basic_initialsql.png)

**Hinweis:** Tableau untersucht die Anweisung nicht auf Fehler.Die SQL-Anweisung wird bei der Herstellung der Verbindung an die Datenbank gesendet.

Unter Umständen ist es mit Ihrer Softwarelizenz nicht möglich, SQL-Anfangsdaten mit Ihrer Verbindung zu verwenden.Wenn Sie in Tableau Server veröffentlichen, muss der Server so konfiguriert sein, dass SQL-Anfangsdatenanweisungen zulässig sind.Standardmäßig ist die Serversoftware so konfiguriert, dass die Anweisungen ausgeführt werden können, wenn die Arbeitsmappe in einem Webbrowser geladen wird.

Administratoren können den Server mit dem Befehl `tsm configuration set` so konfigurieren, dass anfängliche SQL-Anweisungen ignoriert werden.

`tsm configuration set -k vizqlserver.initialsql.disabled -v true`

Wenn der Server anfängliche SQL-Anweisungen nicht zulässt, wird die Arbeitsmappe zwar geöffnet, doch die anfänglichen SQL-Befehle werden nicht gesendet.

Für weitere Informationen über den Befehl `tsm configuration set`, siehe [Tableau Server-Hilfe](https://help.tableau.com/current/server/de-de/cli_configuration_tsm.htm#TSMSet).

## Parameter in einer SQL-Anfangsdatenanweisung

Sie können Parameter in einer SQL-Anfangsdatenanweisung an Ihre Datenquelle weiterleiten.Die folgende Liste zeigt mehrere Vorteile der Verwendung von Parametern in einer anfänglichen SQL-Anweisung.

- Sie können mit den Parametern TableauServerUser oder TableauServerUserFull einen Identitätswechsel konfigurieren.
- Sofern Ihre Datenquelle dies unterstützt, können Sie die Sicherheitsfunktion auf Zeilenebene einrichten (z. B. für Oracle VPD oder SAP Sybase ASE), um sicherzustellen, dass die Benutzer nur die Daten sehen können, für die sie Anzeigeberechtigungen haben.
- Sie können weitere Einzelheiten bei der Anmeldung wie z. B. die Tableau-Version oder den Arbeitsmappennamen bereitstellen.

Folgende Parameter werden in einer SQL-Anfangsdatenanweisung unterstützt:

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Parameter</span></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Beschreibung</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Beispiel eines zurückgegebenen Werts</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">TableauServerUser</span></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Der Benutzername des aktuellen Serverbenutzers.Wird beim Einrichten des Identitätswechsels auf dem Server verwendet.Gibt einen Leerstring zurück, wenn der Benutzer nicht bei Tableau Server angemeldet ist.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">jsmith</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">TableauServerUserFull</span></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Der Benutzername und die Domäne des aktuellen Serverbenutzers.Wird beim Einrichten des Identitätswechsels auf dem Server verwendet.Gibt einen Leerstring zurück, wenn der Benutzer nicht bei Tableau Server angemeldet ist.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">domain.lan\jsmith</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">TableauApp</span></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Der Name der Tableau-Anwendung.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> Professional</p><p>Tableau Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">TableauVersion</span></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Die Version der Tableau-Anwendung.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">9.3</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">WorkbookName</span></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Der Name der Tableau-Arbeitsmappe.Verwenden Sie ihn nur in Arbeitsmappen mit einer eingebetteten Datenquelle.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Finanzanalyse</td></tr></tbody></table>

> [!WARNING]
> 
> **Warnung:**Tableau Desktop schließt keine Domäne mit ein.Sie können eine mit einschließen, wenn Sie keine Delegierung verwenden und "tsm configuration set -k DelegationUseFullDomainName=-v true--force-keys" festlegen.

Die folgenden Beispiele zeigten unterschiedliche Möglichkeiten, wie Sie Parameter in einer SQL-Anfangsdatenanweisung nutzen können.

- Bei diesem Beispiel wird der Sicherheitskontext auf einem Microsoft SQL-Server festgelegt:
    
    `EXECUTE AS USER = [TableauServerUser] WITH NO REVERT;`
- Dieses Beispiel zeigt, wie Sie in einer DataStax-Datenquelle mit Parametern Details zur Anmeldung hinzufügen oder eine Sitzungsvariable einrichten können, um die Daten nachzuverfolgen:
    
    `SET TABLEAUVERSION [TableauVersion];`
- Dieses Beispiel kann herangezogen werden, um die Sicherheit auf Zeilenebene für Oracle-VPD einzurichten:
    
    `begin`
    
     `DBMS_SESSION.SET_IDENTIFIER([TableauServerUser]);`
    
    `end;`
    
    Hinweis: Oracle PL/SQL-Blöcke müssen mit einem nachgestellten Semikolon abgeschlossen werden.Informationen zur richtigen Syntax finden Sie in der Oracle-Dokumentation.

### Verschieben der Ausführung einer Anweisung auf den Server

Sie können eine anfängliche SQL-Anweisung verschieben, sodass sie nur auf dem Server ausgeführt wird.Ein Grund für die Verschiebung der Ausführung einer Anweisung auf den Server ist, wenn Sie nicht die Berechtigung zum Ausführen der Befehle haben, die einen Identitätswechsel festlegen.Verwenden Sie die Tags <ServerOnly></ServerOnly>, um die nur auf dem Server auszuführenden Befehle einzuschließen.

Beispiel:

CREATE TEMP TABLE TempTable(x varchar(25));
INSERT INTO TempTable VALUES (1);
<ServerOnly>INSERT INTO TempTable Values(2);</ServerOnly>

### Sicherheit und Identitätswechsel

Falls Sie den Parameter TableauServerUser oder TableauServerUserFull in einer anfänglichen SQL-Anweisung verwenden, müssen Sie eine entsprechende Verbindung erstellen, die nicht mit anderen Benutzern geteilt werden kann.Dadurch wird zudem das Teilen des Zwischenspeichers eingeschränkt, wodurch die Sicherheit erhöht, aber die Geschwindigkeit verringert werden kann.

**Hinweis:**Tableau Bridge unterstützt keinen SQL-Identitätswechsel unter Verwendung initialer SQL-Befehle.

## Fehlerbehebung „Tabelle erstellen“ für MySQL- und Oracle-Verbindungen

#### Bei MySQL-Verbindungen werden Tabellen nicht aufgelistet, nachdem sie mithilfe von anfänglicher SQL erstellt wurden.

Wenn Sie eine Verbindung mit MySQL herstellen und anfängliche SQL ausführen, werden Tabellen möglicherweise aufgrund der Art und Weise, wie Tableau die Abfrage erstellt, nicht angezeigt:

CREATE TABLE TestV1.testtable77(testID int);

Um dieses Problem zu beheben, fügen Sie der SQL-Anweisung `IF NOT EXISTS` hinzu:

CREATE TABLE IF NOT EXISTS TestV1.TestTable(testID int);

#### Bei Oracle-Verbindungen führt die Verwendung von anfänglicher SQL zum Erstellen einer Tabelle dazu, dass Tableau abstürzt.

Wenn Sie eine Verbindung zu Oracle herstellen und eine anfängliche SQL-Anweisung ausführen, bleibt Tableau aufgrund der Art und Weise, wie Tableau die Abfrage erstellt, in einer Endlosschleife hängen:

CREATE TABLE TEST\_TABLE (TESTid int)

Verwenden Sie die folgende SQL-Anweisung, um dieses Problem zu beheben:

BEGIN
EXECUTE IMMEDIATE 'create table test\_table(testID int)';
EXCEPTION
WHEN OTHERS THEN NULL;
END;