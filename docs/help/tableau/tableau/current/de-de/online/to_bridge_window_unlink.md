---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e46e973cd6d334a0fc8c0deba17a15d50c06aa4542904ac9050ce3d5f0e7b5b9
title: Stoppen der Datenaktualisierung über den Windows-Client
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_bridge_window_unlink.md
canonical_url: https://help.tableau.com/current/online/de-de/to_bridge_window_unlink.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 502b3d6b01b6a8129eff33a25c3fb20991f2f74c258925df5f2290c4906e3916
description: Stop refreshing data through the Tableau Bridge Windows client.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Stoppen der Datenaktualisierung über den Windows-Client

In diesem Thema wird beschrieben, wie ein Besitzer einer Datenquelle das Aktualisieren von Daten über den Windows-Client von Tableau Bridge beenden kann, wenn Bridge-Zeitpläne ausgeführt werden.

## Entfernen einer Datenquelle

Eine Möglichkeit, einen Client daran zu hindern, eine Datenquelle zu aktualisieren, die den Bridge (Legacy)-Zeitplan verwendet, ist es, die Datenquelle aus dem Client zu entfernen.

1. Öffnen Sie die Windows-Taskleiste und klicken Sie auf das Bridge-Symbol, um den Client zu öffnen.
2. Bewegen Sie den Mauszeiger über den Namen der Datenquelle und klicken Sie auf das Entfernensymbol neben dem Namen der Datenquelle.

## Vorübergehendes oder permanentes Einstellen der Bridge-Verwendung

- Um die Verwendung eines Clients zu beenden und seine Aktualisierungen der Datenquellen temporär auszusetzen, öffnen Sie den Client über die Taskleiste und wählen Sie im Einstellungsmenü in der oberen rechten Ecke Beenden aus.
    
    Beim Beenden bleiben die Datenquellen und die zugehörigen Verbindungseinstellungen unverändert erhalten.
- Klicken Sie zum Anhalten eines Clients und zum dauerhaften Entfernen der Datenquellen, die der Client mit Tableau Cloud verknüpft, mit der rechten Maustaste auf das Bridge-Symbol in der Taskleiste, und wählen Sie Verknüpfung aufheben aus.
    
    ![Verknüpfung aufheben, um alle Dateninformationen zu entfernen und keine Aktualisierungen mehr an Tableau Cloud zu senden](/tableau/current/de-de/online/de-de/Img/to_sync_unlink.png)
    
    Wenn Sie die Verknüpfung eines Clients aufheben, werden auch alle Verbindungsinformationen vom Client entfernt, einschließlich der gespeicherten Datenbankanmeldeinformationen und der Anmeldeinformationen für das Tableau Cloud-Konto.

### Auswirkungen beim Beenden und beim Aufheben der Verknüpfung

Wenn Sie den Client beenden und die nächste Aktualisierung erfolgt, während der Client vorübergehend beendet ist, wird dem Datenquelleneigentümer eine Warnung in Tableau Cloud angezeigt und eine E-Mail-Benachrichtigung gesendet.

Wenn Sie die Verknüpfung eines Clients aufheben, empfehlen wir Ihnen, die Bridge (Legacy)-Zeitpläne zu löschen, die der Client ausführt. Weitere Informationen finden Sie unten unter [Löschen des Bridge (Legacy)-Zeitplans nach Aufheben der Client-Verknüpfung](#Delete).

### Löschen des Bridge (Legacy)-Zeitplans nach Aufheben der Client-Verknüpfung

Wenn Sie die Verknüpfung des Clients aufheben, sollten Sie auch die Bridge (Legacy)-Aktualisierungszeitpläne löschen, die der Client ausführt. Wenn ein Zeitplan nicht gelöscht wird, wird versucht, die Aktualisierung wie geplant auszuführen. In solchen Fällen kann es vorkommen, dass Sie Benachrichtigungen über fehlgeschlagene Aktualisierungen erhalten.

1. Melden Sie sich bei Tableau Cloud an, und navigieren Sie zu der Datenquelle.
2. Klicken Sie auf der Datenquellenseite auf die Registerkarte **Extraktaktualisierungen**.
3. Aktivieren Sie das Kontrollkästchen neben dem erstellten Zeitplan und dann Aktionen > Löschen aus.

## Dauerhaftes Entfernen eines Clients von einer Site

Sie können einen Client dauerhaft von einer Site entfernen, wodurch der Client beim Einrichten eines Bridge (Legacy)-Zeitplans nicht mehr sichtbar ist.

1. Melden Sie sich bei Tableau Cloud an, und navigieren Sie zur Seite "Kontoeinstellungen".
2. Klicken Sie unter "Verbundene Clients" neben dem Client, den Sie dauerhaft von der Site entfernen möchten, auf Löschen.