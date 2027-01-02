---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b2cc8f2519f7437d8cdfe77c55b17f31ec598ecdc19a1dd9da543f6a01f2ebf2
title: Aktualisieren des Ablaufdatums und der Attribute für den Produktschlüssel
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/license_refresh.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/license_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ca4ef818993150a4d4a218106fded97cbac8ca7e94b4f800f5751f5d2fd35515
description: Refresh the expiration date and attributes of a Tableau Server product key.
---
[Zum Hauptinhalt springen](#main-content)

# Aktualisieren des Ablaufdatums und der Attribute für den Produktschlüssel

Bei Verwendung von Server-ATR und aktualisierbarer Subscription-Lizenzierung (USL) brauchen Sie Ihre(n) Produktschlüssel nicht zu aktualisieren, wenn Sie eine neue Abonnementlaufzeit erwerben oder Ihrer Bereitstellung Rollen und/oder Features hinzufügen. Der Grund dafür ist Folgender: Wenn sich im Laufe der Zeit etwas bei der Kapazität, Funktion und Laufzeit Ihrer Tableau Server\-Lizenz ändert, können USL-Produktschlüssel entsprechend aktualisiert werden. Und Server-ATR aktualisiert die Produktschlüssel automatisch für Sie als Hintergrundprozess.

**Hinweis:** Wenn Sie kürzlich im Zusammenhang mit einer Subscription-Verlängerung für USL freigeschaltet wurden, können Sie Ihre Lizenzierung nicht wie hier beschrieben aktualisieren. Suchen Sie stattdessen im Tableau-Kundenportal nach dem neuen USL-kompatiblen Produktschlüssel, der innerhalb Ihrer Bereitstellung aktiviert werden muss (siehe [Aktivieren und Registrieren von Tableau Server](https://help.tableau.com/current/server-linux/de-de/activate.htm)). Ihre ursprünglichen Produktschlüssel wurden nicht verlängert und sollten in Ihrer Bereitstellung nicht mehr verwendet werden.

Wenn Sie kein Server-ATR verwenden, können Sie Ihre(n) Produktschlüssel manuell aktualisieren. Wenn Sie einen Produktschlüssel vor dem Ablaufdatum für ein Abonnement (Laufzeit) aktualisieren, ändert sich der Produktschlüssel nicht, aber das Ablaufdatum wird geändert. Das kann zu einer Diskrepanz zwischen den im Tableau-Kundenportal aufgeführten Produktschlüsseln und den Schlüsseln führen, die in der TSM-Produktschlüsselliste von Tableau Server aufgeführt sind. Der Produktschlüssel ändert sich am Ablaufdatum oder kurz danach. Wenn der Produktschlüssel für ein Subscription (Laufzeit) nicht aktualisiert wird und abgelaufen ist, funktioniert Tableau nicht mehr und Sie müssen einen neuen Produktschlüssel im Tableau-Kundenportal aktivieren, um Ihre Tableau Server\-Installation erneut zu lizenzieren (unabhängig davon, ob Sie Server-ATR- oder manuelle Aktivierung verwenden).

Wenn der Produktschlüssel hingegen unbefristet ist (Legacy) und seine Wartung abgelaufen ist, wird Tableau weiterhin ausgeführt, aber Sie haben erst dann Zugriff auf Upgrades, wenn die Wartung erneuert wurde. Nach der Erneuerung der Wartung müssen Sie, wenn Sie Server-ATR nicht verwenden, den vorhandenen Product Key aktualisieren, um das Ablaufdatum der Wartung zu aktualisieren. Der Produktschlüssel wird nie geändert. Weitere Informationen zu verschiedenen Produktschlüsseltypen und zugehörigen Lizenzen finden Sie in [tsm licenses list](https://help.tableau.com/current/server-linux/de-de/cli_licenses_tsm.htm#TSMLicenseList).

**Hinweis:** In diesem Thema wird beschrieben, wie das Ablaufdatum für Tableau Server, Advanced Management und Datenmanagement aktualisiert wird. Informationen zum Aktualisieren des Wartungsdatums für Tableau Desktop finden Sie unter [Aktualisieren des Product Keys](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_automate.htm#refresh-the-product-key-tableau-desktop-only) in der Bereitstellungsanleitung für Tableau Desktop und Tableau Prep.

## Voraussetzungen

Überprüfen Sie das Ablaufdatum Ihrer Lizenz(en). Sie können das Ablaufdatum anzeigen. Halten Sie sich dazu an die folgende Vorgehensweise für die TSM-Webschnittstelle, oder führen Sie [tsm licenses list](https://help.tableau.com/current/server-linux/de-de/cli_licenses_tsm.htm#TSMLicenseList) an der Befehlszeile aus.

- Vergleichen Sie das Datum mit dem Datum, das im [Tableau-Kundenportal](http://customer.tableausoftware.com/) angezeigt wird.
- Wenn das Portal nicht das erwartete Datum anzeigt, wenden Sie sich an [Kundenerfolg](https://www.tableau.com/de-de/support/customer-success).
- Rufen Sie zum Verlängern Ihrer Lizenz die Webseite zu den [Tableau-Verlängerungen](https://www.tableau.com/de-de/support/renew) auf.

Wenn das in TSM angezeigte Datum mit dem im Portal angezeigten Datum nicht übereinstimmt und der darauf folgende Aktualisierungsvorgang fehlschlägt, wenden Sie sich an den [Tableau-Support](https://www.tableau.com/de-de/support).

**Hinweis:** Um Ihren Produktschlüssel in einer Offline-Umgebung zu aktualisieren, besuchen Sie das Tableau-Kundenportal, wo Sie die Offline-Aktivierungs-ID für Ihre letzte Verlängerung erhalten. Anschließend können Sie Ihren Produktschlüssel aktivieren. Weitere Informationen zur Offline-Aktivierung finden Sie unter [Offline-Aktivieren von Tableau Server](https://help.tableau.com/current/server-linux/de-de/activate_off.htm). Aktivieren Sie alle Produktschlüssel, bevor Sie Tableau Server starten. Andernfalls verlieren einige Benutzer möglicherweise die Lizenz.

1. Öffnen Sie TSM in einem Browser:
    
    https://<tsm-computer-name>:8850
2. Klicken Sie auf **Konfiguration** und Lizenzierung und dann auf Alles aktualisieren:
    
    ![Lizenzierungsseite mit hervorgehobener Schaltfläche "Alle aktualisieren".](/tableau/current/de-de/server-linux/de-de/Img/licensing-refresh.png)

1. Öffnen Sie als Administrator eine Eingabeaufforderung auf dem Primärknoten (d.h. auf dem Knoten, auf dem TSM installiert ist).
2. Führen Sie den folgenden Befehl aus:
    
    `tsm licenses refresh`