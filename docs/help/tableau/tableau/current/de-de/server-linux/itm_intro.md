---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 780f1adab9697afcf86e3c488191c7978efb8aceda19030babdaae1f2e0b05a4
title: Über Advanced Management
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/itm_intro.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6e42c6e1174d6bfca3267b707077cd6c69409b0b94724d9989528fd2bd722a34
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Über Tableau Advanced Management in Tableau Server

**Wichtig:** Ab dem 16. September 2024 ist Advanced Management nicht mehr als unabhängige Add-on-Option verfügbar. Advanced Management-Funktionen sind nur verfügbar, wenn Sie Advanced Management zuvor erworben haben oder wenn Sie bestimmte Lizenzeditionen kaufen: Tableau Enterprise, Tableau Cloud+ oder Tableau+ Bundle (Tableau Cloud verfügbar), oder Tableau Enterprise oder Tableau Server+ (Tableau Server verfügbar).

Tableau Advanced Management ist eine Zusammenstellung von Features für Tableau Server, die erweiterte Sicherheits-, Verwaltungs- und Skalierbarkeitsfunktionen bietet. Die erweiterten Verwaltungsfunktionen stehen Ihnen zur Verfügung, wenn Sie über Tableau Enterprise verfügen.

**Hinweis:** Tableau Advanced Management enthält mehrere Tableau Server-Features und zwei separat installierte Tools: Content Migration Tool von Tableau und Tableau Resource Monitoring Tool. Weitere Informationen finden Sie weiter unter in diesem Thema in der [Tabelle zu den Features](#feature_table).

## Advanced Management Lizenzanforderungen

Advanced Management wird pro Bereitstellung lauf Tableau Server izenziert, entweder benutzer- oder corebasiert. Eine Bereitstellung umfasst eine lizenzierte Tableau Server\-Produktionsinstallation und zwei lizenzierte Tableau Server\-Nicht-Produktionsinstallationen, die die Produktionsinstallation unterstützen. Weitere Informationen zur Bereitstellung finden Sie in der [EULA-Dokumentation](https://mkt.tableau.com/files/Documentation.pdf?_ga=2.77356117.133433043.1563398594-1734029830.1510592172).

- Advanced Management kann nur in einer lizenzierten Tableau Server\-Bereitstellung aktiviert werden. Das bedeutet, dass Ihr Tableau Server zuerst mit einem gültigen Schlüssel aktiviert werden muss, der entweder benutzer- oder kernbasiert ist, bevor der Advanced Management\-Lizenzschlüssel angewendet wird. Für weitere Informationen zum Erwerb der Advanced Management\-Features und zum Erhalten des Produktschlüssels kontaktieren Sie bitte Ihren Kundenbetreuer.
- Wenn der Produktschlüssel aktiv und aktiviert ist, können Sie alle Features nutzen, die in Advanced Management enthalten sind.
- Wenn der Advanced Management\-Produktschlüssel entfernt oder deaktiviert wird, können Sie die Features, die eine gültige Advanced Management\-Lizenz erfordern, nicht mehr nutzen. Die damit verbundenen Daten werden nicht gelöscht. In jeder Funktion können unterschiedliche Störungen auftauchen, wenn die Lizenz abläuft. Für weitere Informationen zu den einzelnen Features klicken Sie auf die Links in der folgenden Tabelle.

Die folgende Tabelle listet die enthaltenen Funktionen auf, die eine gültige Advanced Management Lizenz erfordern:

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Funktion</th><th>Beschreibung</th><th>Voraussetzungen für die Nutzung des Features</th><th>Version</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/de-de/rmt-intro.htm" class="xref">Über Tableau Resource Monitoring Tool</a></td><td>Bietet einen umfassenden Überblick über den Zustand von <span class="mc-variable Variables.ProductName variable">Tableau Server</span>. Mit <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> können Sie Probleme identifizieren, die zu langsamen Ladezeiten, Extraktionsfehlern und anderen kritischen Problemen führen. So können Sie die Probleme, die sich auf die Benutzerfreundlichkeit auswirken, proaktiv beheben.</td><td>Die Installation von <span class="mc-variable Variables.ProductName variable">Tableau Server</span>, die Sie überwachen, muss über eine <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-Lizenz verfügen.</td><td><p>Verfügbar ab Version&nbsp;2019.3.</p><p>Die Linux-Unterstützung wurde in Version&nbsp;2020.4 eingeführt.</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/de-de/cmt-intro.htm" class="xref">Über Content Migration Tool von Tableau</a></td><td>Die <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span>Lösung bietet eine einfache Möglichkeit, Inhalte zwischen Tableau Server-Projekten, Websites und Implementierungen zu kopieren oder zu migrieren. Dies kann zwischen Projekten auf separaten Tableau Server-Installationen (z.B. zwischen einer Entwicklungsinstanz von Tableau Server und einer Produktionsinstanz von Tableau Server) oder zwischen Projekten auf einer einzelnen Tableau Server-Installation erfolgen.</td><td><ul><li>Sowohl der Quell-Tableau Server (Server, von dem Sie den Inhalt übertragen) als auch der Ziel-Tableau Server (Server, auf den Sie den Inhalt übertragen) müssen über eine gültige <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> Lizenz verfügen.</li><li>Das Content Migration Tool muss auf einer Version von Microsoft Windows installiert sein, die .NET 4.6.1 (Windows 7 oder höher, Windows Server 2008R2 oder höher) unterstützt.</li></ul></td><td>Verfügbar ab Version&nbsp;2019.3.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/de-de/activity_log_overview.htm" class="xref">Aktivitätsprotokoll</a></td><td>Das Aktivitätsprotokoll schreibt Protokollereignisse zur weiteren Analyse und Prüfung in den Ordner für VizPortal-Protokolle auf der lokalen Festplatte geschrieben.</td><td><p>Der Tableau Server muss über eine gültige <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> Lizenz verfügen.</p></td><td>Verfügbar ab Version&nbsp;2022.3.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/de-de/server_external_repo.htm" class="xref">Externes Repository von Tableau Server</a></td><td>Ermöglicht es Ihnen, das Tableau Server-Repository extern für Tableau Server bereitzustellen. Das Tableau Server Repository ist eine PostgreSQL-Datenbank, die Daten über alle Benutzerinteraktionen speichert, Extrakte aktualisiert und vieles mehr.</td><td>Der Tableau Server, der ein externes Repository verwendet, muss über eine <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> Lizenz verfügen.</td><td><p>Verfügbar ab Version&nbsp;2019.3.</p><p>- AWS wird in Tableau Server ab Version&nbsp;2019.3 unterstützt.</p><p>- Azure wird in Tableau Server ab Version&nbsp;2020.4 unterstützt.</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/de-de/server_node_roles.htm" class="xref">Workload-Management durch Knotenrollen</a>&gt;</td><td>Mithilfe von Knotenrollen können Sie konfigurieren, wo bestimmte Arten von Workloads in Ihrer Tableau Server-Installation verarbeitet werden. Die Funktionen der Knotenrollen ermöglichen es Ihnen, Ressourcen für bestimmte Workloads zu reservieren und zu skalieren (z.B. Extraktaktualisierungen, Abonnements).</td><td>Der Tableau Server muss über eine gültige <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> Lizenz verfügen.</td><td>Verfügbar ab Version&nbsp;2019.3.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/de-de/security_kms.htm" class="xref">Tableau Server-Schlüsselverwaltungssystem</a></td><td>Bietet Ihnen zusätzliche Funktionen zur Konfiguration von Tableau Server, um AWS als KMS für die Extraktverschlüsselung zu verwenden.</td><td>Der Tableau Server muss über eine gültige <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> Lizenz verfügen.</td><td><p>Verfügbar ab Version&nbsp;2019.3.</p><p>- AWS wird in Tableau Server ab Version&nbsp;2019.3 unterstützt.</p><p>- Azure wird in Tableau Server ab Version&nbsp;2021.1 unterstützt.</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/de-de/server_external_filestore_storage.htm" class="xref">Externer Tableau Server-Dateispeicher</a></td><td>Ermöglicht Ihnen die Verwendung von Network Attached Storage (NAS) als Dateispeicher. Dadurch ist das lokale Ausführen des Dateispeichers auf Ihrem Tableau Server nicht mehr erforderlich.</td><td>Der Tableau Server muss über eine gültige <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> Lizenz verfügen.</td><td>Verfügbar ab Version&nbsp;2020.1.</td></tr><tr><td>Hintergrundprozesskomponenten-Ressourcenlimits von Tableau</td><td>Der Resource Limits Manager von Tableau Server verfolgt die Ressourcennutzung der Hintergrundprozesskomponente in Bezug auf die festgelegten Ressourcenlimits, um sicherzustellen, dass die Ressourcenlimits korrekt angewendet werden.</td><td>Tableau Server muss über eine gültige <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-Lizenz verfügen.</td><td>Verfügbar ab Version&nbsp;2022.1.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/de-de/server_tsig_overview.htm" class="xref">Tableau Server Independent Gateway</a></td><td>Tableau Server Independent Gateway ermöglicht es Ihnen, einen von Tableau Server verwalteten Reverseproxy auf einem separaten Computer zu installieren. Installieren Sie Independent Gateway in Ihrer DMZ ("entmilitarisierte Zone"), damit Ihre Serverinstallation und alle Ihre Daten sicher sind. Das Independent Gateway kann in einer Vielzahl von Konfigurationen verwendet und skaliert werden, um Ihre Client-Verbindungsanforderungen zu erfüllen.</td><td>Tableau Server muss über eine gültige <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-Lizenz verfügen.</td><td>Verfügbar ab Version&nbsp;2022.1.</td></tr></tbody></table>

## Aktivieren des Advanced Management\-Produktschlüssels

Die Advanced Management Lizenz wird auf eine Tableau Server-Installation angewendet und kann sowohl für benutzer- als auch für kernbasierte Installationen verwendet werden.

Hier erhalten Sie einen kurzen Überblick darüber, wie Sie Advanced Management auf Ihrer Tableau Server-Installation aktivieren können.

Verwenden der TSM-Webschnittstelle

1. Öffnen Sie TSM in einem Browser:
    
    https://<tsm-computer-name>:8850
2. Klicken Sie auf **Lizenzierung** auf der Registerkarte **Konfiguration**.@@@ Klicken Sie auf **Lizenz aktivieren**.
3. Geben oder fügen Sie Ihren Advanced Management\-Produktschlüssel ein und klicken Sie auf **Aktivieren**.
4. Geben Sie auf der Seite **Registrieren** Ihre Registrierungsdaten ein und klicken Sie auf **Registrieren**.
5. Folgen Sie den Anweisungen und starten Sie Tableau Server neu, nachdem die Registrierung abgeschlossen ist.
    
    **Hinweis:** Wenn es sich um eine Neuinstallation von Tableau Server handelt und Sie einen Advanced Management\-Schlüssel anwenden, bevor Sie den Tableau Server Produktschlüssel anwenden, wird ein Fehler angezeigt. Sie können jedoch die Installation fortsetzen und den Lizenzschlüssel von Tableau Server mit den oben beschriebenen Schritten anwenden.

Verwenden der TSM-Befehlszeile

1. Öffnen Sie eine Eingabeaufforderung als Administrator auf einem Knoten im Tableau Server-Cluster.
2. Führen Sie den folgenden Befehl mit Ihrem Advanced Management Lizenzschlüssel aus, um die Lizenz zu aktivieren:
    
    `tsm licenses activate -k <server-management-add-on-product key>`
    
    **Hinweis:** Wenn es sich um eine Neuinstallation von Tableau Server handelt, führen Sie den Befehl zweimal aus – zuerst mit dem Tableau Server-Produktschlüssel und dann mit einem Advanced Management\-Produktschlüssel.
3. Übernehmen Sie die Änderungen und starten Sie den Server neu:
    
    `tsm pending-changes apply`

### Wer kann dies tun?

Nur Serveradministratoren können Produktschlüssel für Advanced Management aktivieren.

## Andere Artikel in diesem Abschnitt