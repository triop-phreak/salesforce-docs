---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 696d8e25fda3f726cbcf1eaac5ec8a65464c2bd2f9cc7d17ee93372502b80f21
title: Sicherheit auf Zeilenebene in der Datenbank
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/rls_datasource.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/rls_datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5765cd9d48379c84495a94dd8d69287ad49522e7a27eb1f3b3328fcf5390a87
description: Use existing database row-level security techniques with Tableau.
---
[Zum Hauptinhalt springen](#main-content)

# Sicherheit auf Zeilenebene in der Datenbank

Wenn Ihr Unternehmen bereits Anstrengungen unternommen hat, um Sicherheit auf Zeilenebene (Row-Level-Security, RLS) in einer Datenbank zu verbessern, können Sie möglicherweise eine der folgenden Techniken anwenden, um die Vorteile Ihrer vorhandenen RLS zu nutzen.Um die Sicherheitsmodelle der Datenbank nutzen zu können, sind Direktverbindungen erforderlich.Darüber hinaus sind diese Techniken in Tableau Cloud wahrscheinlich nicht verfügbar. Der Tableau-Benutzername für Tableau Cloud ist eine eindeutige E-Mail-Adresse, die in der Regel nicht die Benutzeridentität auf der Datenbankseite ist.

Im Vergleich mit dem Neuerstellen ist es im Hinblick auf Tableau nicht unbedingt einfacher oder besser, ein integriertes RLS-Modell zu implementieren. Diese Techniken werden in der Regel genutzt, wenn eine Organisation bereits in diese Technologien investiert hat und die Investition bestmöglich ausnutzen möchte.

**Hinweis:** Informationen zu den Alternativen, die Sie für die Implementierung von Sicherheit auf Zeilenebene in Tableau verwenden können, finden Sie unter [Übersicht über Optionen für Sicherheit auf Zeilenebene in Tableau](https://help.tableau.com/current/server-linux/de-de/rls_options_overview.htm).

## Identitätswechsel (Microsoft SQL Server)

Microsoft SQL Server (und einige verwandte Systeme) können so konfiguriert werden, dass Benutzer der Datenbank nur Zugriff auf Ansichten mit integrierten RLS-Filtern haben, entweder unter Verwendung von Sicherheitsverknüpfungstabellen oder Ansichten, die vom DBA erstellt wurden.Tableau kann dies mithilfe eines Konzepts namens "Identitätswechsel" nutzen.

Beim Veröffentlichen einer Tableau-Datenquelle, die eine MS SQL Server-Verbindung in Tableau Server enthält, stehen zwei Authentifizierungsoptionen zur Verfügung, um den Identitätswechsel zu nutzen.Das angezeigte Menü hängt davon ab, ob Sie sich mit der Netzwerkauthentifizierung oder durch Eingabe von Anmeldeinformationen (Benutzername/Kennwort) beim SQL Server angemeldet haben.

Um die RLS-Filterung für jeden Benutzer zu aktivieren, der auf die veröffentlichte Datenquelle in Tableau Server zugreifen kann, müssen entweder das ausführende AD-Konto oder die eingebetteten SQL-Serveranmeldeinformationen über die Berechtigung für das AUSFÜHREN ALS für sämtliche Tableau-Benutzer in der Datenbank, die auf das Dashboard oder die Datenquelle zugreifen, verfügen.Alle Tableau-Benutzer müssen als Benutzer auf dem Datenbankserver vorhanden sein und über SELECT-Berechtigungen für die Ansichten verfügen, mit denen eine Verbindung hergestellt werden soll (und auf die RLS angewendet werden soll).Eine umfassende Auflistung der Anforderungen finden Sie unter [Anforderungen für den Identitätswechsel](https://help.tableau.com/current/server-linux/de-de/impers_requ.htm).

**Hinweis:** Tableau Bridge unterstützt keinen SQL-Identitätswechsel unter Verwendung initialer SQL-Befehle

## Kerberos und eingeschränkte Delegation

Die eingeschränkte Delegierung in Tableau Server mit Kerberos funktioniert ähnlich wie der Identitätswechsel, da Tableau Server die Kerberos-Anmeldeinformationen der Ansicht einer Arbeitsmappe bzw. einer Ansicht verwenden kann, um eine Abfrage im Namen des Betrachters auszuführen. Wenn für die Datenbank RLS eingerichtet ist, werden dem Betrachter der Arbeitsmappe also nur die eigenen Daten angezeigt.

Informationen zur umfassenden Liste der Datenbanken, in denen die Kerberos-Delegierung unterstützt wird, finden Sie unter [Aktivieren der Kerberos-Delegierung](https://help.tableau.com/current/server-linux/de-de/kerberos_delegation.htm).Active Directory ist erforderlich; der Computer, auf dem Tableau Server installiert ist, muss an die Active Directory-Domäne angeschlossen sein.Es muss sich bei der beim Veröffentlichen der Datenquelle angegebenen [Authentifizierungsmethode](https://help.tableau.com/current/pro/desktop/de-de/publishing_sharing_authentication.htm#kerberos-environments) um die Anmeldeinformationen des Viewers (der anzeigenden Person) handeln.

Beachten Sie, dass Kerberos für RLS genutzt werden kann, wenn Microsoft Analysis Services verwendet wird.

### OLAP-Cubes

OLAP-Cubeverbindungen in Tableau verfügen nicht über das Äquivalent eines Datenquellenfilters, der für die tabellenbasierte RLS-Methode für Berechtigungen in Tableau oder für den Zugriff auf die USERNAME()-Funktion erforderlich ist.Aus diesen Gründen ist die Verwendung von Kerberos und eingeschränkter Delegierung ein empfohlener Ansatz für RLS mit OLAP-Datenbanken, der Tableau die Nutzung von Benutzerfiltern ermöglicht, die bereits auf der OLAP-Server-Seite implementiert wurden.

Wenn die Benutzer, die das Dashboard anzeigen, nicht Teil der Domäne sind, ist der manuelle Ansatz zum Erstellen von Benutzerfiltern möglich.Da der generierte Benutzerfiltersatz jedoch nicht als Datenquellenfilter hinzugefügt werden kann und stattdessen im Filterregal vorhanden ist, ist es wichtig, dass die Funktionalität für die Webbearbeitung und das Herunterladen von Arbeitsmappen für veröffentlichte Ansichten, die diese Methode verwenden, nicht zulässig ist.

## SAML-Delegierung und SAP HANA

Wenn Tableau Server so konfiguriert ist, dass [Konfigurieren des SSO für SAP HANA](https://help.tableau.com/current/server-linux/de-de/config_sap_hana_sso.htm) verwendet wird, um eine Single Sign-On-Umgebung bereitzustellen, werden die Viewer-Anmeldeinformationen verwendet, um die Abfrage als der Benutzer auszuführen, der innerhalb der auf Benutzerebene angewendeten Sicherheit arbeitet.Es muss sich bei der beim Veröffentlichen der Datenquelle angegebenen [Authentifizierungsmethode](https://help.tableau.com/current/pro/desktop/de-de/publishing_sharing_authentication.htm#kerberos-environments) um die Anmeldeinformationen des Viewers (der anzeigenden Person) handeln.

## Anfängliche SQL-Anweisungen für das Erzwingen einer benutzerspezifischen Sitzung (Oracle VPD)

Mit anfänglichen SQL-Anweisungen können Sie einen SQL-Befehl angeben, der bei Herstellung einer Verbindung mit der Datenbank ausgeführt wird, um temporäre Tabellen einzurichten, die während der Sitzung verwendet werden sollen, oder um eine benutzerdefinierte Datenumgebung einzurichten.

Für Oracle VPD können Sie eine für einen Benutzer spezifische Sitzung einrichten, indem Sie eine bestimmte gespeicherte Prozedur oder Funktion ausführen, um den Kontext der Datenbankverbindung so festzulegen, dass er dem Benutzernamen des Tableau-Benutzers entspricht:

begin
DBMS\_SESSION.SET\_IDENTIFIER(\[TableauServerUser\]);
end;

Für die Verwendung dieser Anforderungen für RLS gelten dieselben hohen Anforderungen wie für Identitätswechsel. Der DBA muss VPD und alle zugeordneten Benutzer einrichten, damit sie in der Datenbank vorhanden sind.

Auf MS SQL Server können Sie EXECUTE als Befehl erzwingen (dies ähnelt jedoch dem, was Tableau bereits mit Identitätswechsel tut):

EXECUTE AS USER = \[TableauServerUser\] WITH NO REVERT;

**Hinweis:** Wenn die Datenquelle eingebettet ist und ein Benutzer über Berechtigungen zum Bearbeiten oder Herunterladen der Arbeitsmappe verfügt, ist das RLS nicht vorhanden, da die anfängliche SQL-Erzwingung problemlos entfernt werden kann.Die Datenquelle sollte separat veröffentlicht werden, anstatt in der Arbeitsmappe eingebettet zu sein.

## Vergleichsmatrix für Sicherheitsmethoden auf Zeilenebene

<table class="table--plain"><colgroup><col><col style="width: 28%;"><col style="width: 28%;"><col style="width: 28%;"></colgroup><tbody><tr><td>Methode</td><td>Nützlich, wenn</td><td>Vorteile</td><td>Nachteile</td></tr><tr><td>Berechtigungstabelle (empfohlen)</td><td><ul><li>Die Datenbank verfügt über ein vorhandenes Berechtigungskonzept</li><li>Die Organisation richtet zum ersten Mal Row Level Security ein</li></ul></td><td><ul><li>Einfach zu testen, zu aktualisieren, zu warten und zu skalieren</li><li>Funktioniert für Direktverbindungen und Extrakte in Version 2018.3+</li></ul></td><td><ul><li>Erfordert das Erstellen und Verwalten der Berechtigungstabelle</li><li>Möglicherweise müssen Sie geeignete Schlüssel auswählen und erstellen, um die Leistung zu optimieren</li></ul></td></tr><tr><td>CONTAINS() mit Extrakten</td><td><ul><li>Implementieren von RLS in Extrakten vor Version 2018.3</li></ul></td><td><ul><li>Ermöglicht es Ihnen, die Vorteile der Extrakteffizienz zu nutzen</li></ul></td><td><ul><li>Erfordert das Zuordnen aller Benutzer zu einer einzelnen Spalte</li><li>Wechsel zu Direktverbindungen aufgrund der Zeichenfolgenberechnung schwierig</li></ul></td></tr><tr><td>Identitätswechsel</td><td><ul><li>Jeder Benutzer, der auf die Daten zugreift, ist als Benutzer auf Ihrem SQL-Server vorhanden (in der Regel interne Bereitstellungen)</li></ul></td><td><ul><li>Die Sicherheit wird an einem Ort geregelt und verwaltet – in der Datenbank</li></ul></td><td><ul><li>Erfordert, dass jede Person, die auf die Ansicht zugreift, als Benutzer in Ihrem SQL Server vorhanden ist</li><li>Funktioniert nur für Microsoft SQL Server</li></ul></td></tr><tr><td>Kerberos</td><td><ul><li>Alle erforderlichen Datenbanken werden für die Kerberos-Delegierung und RLS auf der Datenbank eingerichtet (in der Regel interne Bereitstellungen)</li></ul></td><td><ul><li>Der Name des Betrachters wird in den Zugriffsprotokollen für die Datenbank angezeigt</li><li>Die Sicherheit wird in der Datenbank geregelt und verwaltet.</li></ul></td><td><ul><li>Tableau muss für die Verwendung von "LDAP – Active Directory" konfiguriert werden.</li><li>Tableau Server muss mit der AD-Domäne verbunden sein</li><li>Jeder Benutzer muss in Ihrer AD-Domäne vorhanden sein</li></ul></td></tr><tr><td>Anfängliche SQL-Anweisungen</td><td><ul><li>Die Datenbank unterstützt anfängliche SQL-Anweisungen und RLS ist auf der Datenbankseite eingerichtet</li></ul></td><td><ul><li>Ermöglicht die Übergabe von Tableau-Parametern zur Ladezeit</li><li>Dedizierte Verbindung, die nicht für andere Benutzer freigegeben werden kann</li><li>Benutzer müssen innerhalb der Datenbank vorhanden sein, um Abfragen als Benutzer ausführen zu können</li></ul></td><td><ul><li>Nicht alle Datenbanken unterstützen anfängliche SQL-Anweisungen</li><li>Potenzielle Auswirkungen auf die Leistung aufgrund eingeschränkter Zwischenspeicherfreigabe</li></ul></td></tr></tbody></table>