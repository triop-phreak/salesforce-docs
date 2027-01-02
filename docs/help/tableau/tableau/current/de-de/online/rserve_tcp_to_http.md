---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6558264d7b120dd01929412a3583241fdedb340eca3e7fc871b42fce23c7b7fb
title: Migrieren von Rserve-Verbindungen von TCP zu HTTP
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/rserve_tcp_to_http.md
canonical_url: https://help.tableau.com/current/online/de-de/rserve_tcp_to_http.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3be1e5b477db7ba1ee79bd508ea803f70d46e6af84c24073452db9f3913a4fec
description: Migrate Rserve analytics extension connections from TCP to HTTP to get model calculations, the Function Explorer, and higher limits.
---
[Zum Hauptinhalt springen](#main-content)

# Migrieren von Rserve-Verbindungen von TCP zu HTTP

Ab Oktober 2026 können Sie über HTTP eine Verbindung zu Rserve herstellen.Vor Oktober 2026 hat Tableau mit Rserve nur auf der Transportschicht (TCP) kommuniziert.Eine Rserve-per-HTTP-Verbindung verwendet die [Analyse-Erweiterungen-API](https://tableau.github.io/analytics-extensions-api/), sodass sie dieselben Vorteile wie TabPy und andere Analyse-Erweiterungen in Tableau bietet:

- Zugriff auf [Modellberechnungen](https://help.tableau.com/current/pro/desktop/de-de/r_connection_manage.htm#directly-query-external-analytics-models) und den [Funktions-Explorer](https://help.tableau.com/current/pro/desktop/de-de/r_connection_manage.htm#custom-functions-explorer-for-deployed-models).
- Einfache Anfragen an Ihre Erweiterung sind bis zu zehn Mal schneller.
- Das Nutzlastlimit steigt von 6 MB auf 100 MB.
- Das Timeout-Limit für Anforderungen steigt von 30 Sekunden auf 60 Minuten.

**Hinweis**: Für Rserve-per-TCP gibt es keinen Veraltungstermin, aber künftig wird Rserve nur über HTTP verfügbar sein.Wenn Sie jetzt migrieren, profitieren Sie sofort von den Vorteilen, die Rserve-per-HTTP bietet, und müssen später keine Maßnahmen ergreifen.

Die Migration ist ein einmaliger Prozess:

1. [Schritt 1: Einrichten eines HTTP-Endpunkts für Rserve](#step1RserveHTTP)
2. [Schritt 2: Ersetzen oder Aktualisieren der Rserve-Verbindung](#step2RserveHTTP) – Entweder, indem Sie:
    - **Eine neue Rserve-HTTP-Verbindung erstellen**.Dieser Ansatz ermöglicht es Ihnen, die vorhandene Verbindung unverändert zu lassen, während Sie eine neue Rserve-Verbindung erstellen und testen.Sie müssen Ihre Arbeitsmappen einzeln bearbeiten, um die Migration abzuschließen.
    - **Ihre vorhandene Rserve-Verbindung so ändern, dass sie HTTP verwendet**.Dieser Ansatz ist schneller, aktualisiert jedoch automatisch die Verbindung für alle Arbeitsmappen, die diese verwenden.
3. (Optional) [Schritt 3: Aktualisieren von Arbeitsmappenverbindungen](#step3RserveHTTP) – Wenn Sie sich entscheiden, eine neue Rserve-HTTP-Verbindung zu erstellen, müssen Sie alle Arbeitsmappen aktualisieren, die die alte Verbindung verwenden, damit sie die neue Verbindung verwenden.

Allgemeine Informationen zum Konfigurieren von Analyse-Erweiterungen finden Sie unter .[Konfigurieren von Verbindungen mit Analyse-Erweiterungen](https://help.tableau.com/current/online/de-de/config_r_tabpy.htm)..Informationen zur Verwendung von Analyse-Erweiterungen in Arbeitsmappen finden Sie unter [Übergeben von Ausdrücken mit Analyse-Erweiterungen](https://help.tableau.com/current/pro/desktop/de-de/r_connection_manage.htm) in der _Hilfe zu Tableau Desktop und zur Webdokumenterstellung_.

## Auswirkungen auf Benutzer

Sobald Rserve-Verbindungen zu HTTP migriert wurden, sollte dies kaum oder gar keine Auswirkungen auf Autoren und Geschäftsanwender haben.Die Arbeit mit Analysen ändert sich nicht, abgesehen von einer potenziell schnelleren Leistung und dem Zugriff auf den Funktions-Explorer.Vorhandene Inhalte funktionieren weiterhin, nachdem ihre Verbindung aktualisiert wurde.

## Schritt 1: Einrichten eines HTTP-Endpunkts für Rserve

Um Rserve von TCP zu HTTP zu migrieren, ersetzen Sie Ihre vorhandene Rserve-Verbindung durch eine, die über die Analyse-Erweiterungen-API funktioniert.Sie können jede Methode verwenden, solange diese die Analyse-Erweiterungen-API implementiert, insbesondere die Endpunkte `/info` und `/evaluate`.

Wir empfehlen [RestRserve](https://restrserve.org/), die in diesem Abschnitt beschriebene Methode.Alternativ dazu können Sie auch [Posit Connect](https://docs.posit.co/connect/admin/integrations/tableau/) (zuvor RStudio Connect) als Ihre R-Integration verwenden, aber diese Methode erfordert Änderungen an vorhandenen Arbeitsmappen.

Ein Beispiel für die Verwendung von RestRserve finden Sie unter [Example – RestRserve](https://tableau.github.io/analytics-extensions-api/docs/ae_example_rserve.html "RestRserve-Beispiel auf GitHub") (Beispiel: RestRserve) auf der GitHub-Website der Tableau Analyse-Erweiterungen-API.

## Schritt 2: Ersetzen oder Aktualisieren der Rserve-Verbindung

Neue Rserve-Verbindungen verwenden standardmäßig HTTP.Um bei einer Verbindung zwischen HTTP und TCP zu wechseln, klicken Sie in der oberen rechten Ecke des Rserve-Verbindungsdialogs auf TCP verwenden oder HTTP verwenden.Die Option ändert sich je nach konfiguriertem Verbindungstyp.Bei standardmäßigen HTTP-Verbindungen sieht das Dialogfeld wie folgt aus:

![Dialogfeld „Neue Rserve-HTTP-Verbindung“ mit dem Link „TCP verwenden“ in der oberen rechten Ecke und Feldern für Verbindungsname, Hostname, Port, Benutzername und Kennwort.](/tableau/current/de-de/online/de-de/Img/rserve-http-connection-dialog.png)

Zum Umschalten auf eine HTTP-Rserve-Verbindung gibt es zwei Möglichkeiten:

- **Erstellen einer neuen Verbindung**: Erstellen Sie eine neue Verbindung mit Rserve als Verbindungstyp (standardmäßig HTTP), während Sie Ihre bestehende TCP-Verbindung beibehalten.
    
    Bei diesem Ansatz können Sie die neue Verbindung mit einer oder mehreren Arbeitsmappen erstellen und testen, um sicherzustellen, dass sie wie erwartet funktioniert.Sie müssen dann jede Arbeitsmappe von der alten Verbindung auf die neue umschalten.Sobald alle Arbeitsmappen so aktualisiert wurden, dass sie die neue Verbindung verwenden, können Sie die alte Verbindung löschen.
    
    Details finden Sie unter [Konfigurieren von Verbindungen mit Analyse-Erweiterungen](https://help.tableau.com/current/online/de-de/config_r_tabpy.htm#configure-analytics-extensions-settings).
    
    oder
- **Bearbeiten der Verbindung vor Ort**: Bearbeiten Sie die vorhandene Rserve-Verbindung, und ändern Sie sie von TCP auf HTTP, indem Sie auf HTTP verwenden klicken.
    
    Mit diesem Ansatz können Sie alle Arbeitsmappen schnell aktualisieren, indem Sie die vorhandene Rserve-Verbindung bearbeiten.Nach der Bearbeitung verwendet jede Arbeitsmappe, die die vorhandene Verbindung nutzt, automatisch die aktualisierte Verbindung mit HTTP.
    
    **Wichtig**: Wenn Sie die Verbindung direkt vor Ort bearbeiten, wechselt jede Arbeitsmappe, die die Verbindung verwendet, sofort zu HTTP.Aus diesem Grund sollten Sie Ihren neuen HTTP-Endpunkt mithilfe einer einzelnen Arbeitsmappe testen, bevor Sie die vorhandene Verbindung bearbeiten.

## Schritt 3: Aktualisieren von Arbeitsmappenverbindungen

Wenn Sie, anstatt die vorhandene Verbindung zu bearbeiten, eine neue Verbindung erstellt und sich durch einen Test vergewissert haben, dass die neue HTTP-Verbindung funktioniert, die Verbindung in jeder Arbeitsmappe, die die Rserve-Analyse-Erweiterung verwendet, aktualisieren.Sie können dies entweder manuell durchführen, indem Sie die Schritte in in der Hilfe zu Desktop und Webdokumenterstellung ausführen. Oder Sie automatisieren den Vorgang durch Verwendung der API-Methode [Analyse-Erweiterung für Arbeitsmappe aktualisieren](https://help.tableau.com/current/api/rest_api/de-de/REST/TAG/index.html#tag/Analytics-Extensions-Settings-Methods/operation/AnalyticsExtensionsService_updateWorkbookWithConnection).