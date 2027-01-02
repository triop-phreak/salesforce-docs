---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 49a6f835bb19c39334dca330e916f6e8b2f7314d364de1f0efd9b5d02ac9813c
title: Tableau Desktop- und Tableau Prep Builder-Bereitstellung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/blueprint/bp_client_software.md
canonical_url: https://help.tableau.com/current/blueprint/de-de/bp_client_software.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d98fc759f737f28bfdcf11a05bd545f675d75f778143c79495f215b3bc76f5f
description: Blueprint guidance on deploying Tableau Desktop and Prep Builder to Creator-licensed users.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Desktop- und Tableau Prep Builder-Bereitstellung

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

Administratoren verteilen und installieren [Tableau Desktop und Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_automate.htm) für Benutzer mit Creator-Lizenzen.Wenn Sie eine gepackte Installationsdatei verwenden, können Sie die Installation benutzerspezifisch anpassen und Aufforderungen an den Endbenutzer vermeiden.Wenn Sie Tableau Desktop oder Tableau Prep Builder auf einem Windows- oder Mac-Computer installieren, werden auch die Standardtreiber für die Datenbankkonnektivität installiert.Eine vollständige Liste der Standardtreiber finden Sie unter [Vor der Installation](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_intro.htm).Wenn einige oder alle Treiber nicht installiert werden sollen, können Sie die Liste im Bereich „Anpassen“ des Installationsprogramms für Tableau Desktop entsprechend ändern.Sollten Sie [zusätzliche Treiber](http://tableau.com/de-de/support/drivers) neben den Standardtreibern benötigen, müssen Sie diese auf jedem Computer gesondert installieren.

Durch Unterstützung virtueller Desktops haben Sie die Möglichkeit, Ihre Tableau-Installation für nicht persistente virtuelle Desktops oder für Computer zu optimieren, für die regelmäßig ein Reimaging ausgeführt wird.Wenn Unterstützung für virtuelle Desktops aktiviert ist, werden lizenzierte Tableau-Produktschlüssel oder Login-basierte Lizenzverwaltung automatisch nach einem vorgegebenen Zeitraum deaktiviert, wenn Tableau Desktop oder Tableau Prep Builder keine Verbindung zu einem von Tableau gehosteten Dienst herstellen kann, der die Gültigkeit der Lizenz bestätigt.Das bedeutet, dass Sie keine Aktualisierung oder Deaktivierung durchführen müssen, wenn Sie lizenzierte Produktschlüssel von Tableau oder Login-basierte Lizenzverwaltung verwenden.Desktops, für die lizenzierte Produktschlüssel von Tableau genutzt werden, müssen aber von Zeit zu Zeit mit dem Internet verbunden sein.Für Login-basierte Lizenzverwaltung ist es erforderlich, dass der jeweilige virtuelle Desktop mit Tableau Server kommunizieren kann.Weitere Informationen finden Sie unter [Konfigurieren von Unterstützung für virtuelle Desktops](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_license_deactivate.htm).

BEST-PRACTICE-EMPFEHLUNG:

Die Verwendung von Login-basierter Lizenzverwaltung wird ausdrücklich empfohlen. Damit lässt sich eine große Anzahl an Aktivierungsfehlern verringern sowie die Nutzung virtueller Desktops verbessern. Außerdem erübrigt sich die Verwaltung von Produktschlüsseln.  

Wenn Sie Login-basierte Lizenzverwaltung verwenden, können Sie in Tableau Server mithilfe einer standardmäßigen Verwaltungsansicht die Tableau Desktop\-Nutzung einsehen.Wenn Sie Produktschlüssel nutzen, haben Sie die Möglichkeit, die Tableau Desktop\-Lizenzberichterstattung gemäß der Anleitung unter [Konfigurieren der Tableau Desktop\-Lizenznutzung](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_reporting_admin.htm) einzurichten und zu konfigurieren und die Server-Konfiguration wie im Abschnitt „Lizenzverfolgung“ erläutert fortzusetzen.