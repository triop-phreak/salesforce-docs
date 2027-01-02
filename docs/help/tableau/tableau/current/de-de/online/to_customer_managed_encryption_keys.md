---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e0d76821c645ce5b6c1ff2b61c85a5db1ea182b3f03fa341d9c7cb2295d4201
title: Vom Kunden verwaltete Verschlüsselungsschlüssel
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_customer_managed_encryption_keys.md
canonical_url: https://help.tableau.com/current/online/de-de/to_customer_managed_encryption_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 00aa661c241305341c2779e076511f9c4e85a40a8b8baa9c19d297f0f1caccb2
description: Encrypt site data extracts with customer-managed encryption keys.
products:
  - Tableau Cloud
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Vom Kunden verwaltete Verschlüsselungsschlüssel

Vom Kunden verwaltete Verschlüsselungsschlüssel bieten Ihnen ein zusätzliches Maß an Sicherheit, da Sie hiermit Ihre Site-Datenextrakte mit einem vom Kunden verwalteten Site-spezifischen Schlüssel verschlüsseln können. Die Salesforce KMS-Instanz (Key Management System) speichert den standardmäßigen Site-spezifischen Verschlüsselungsschlüssel für jeden, der Verschlüsselung für eine Site aktiviert.

Informationen zur Verwendung eines externen Schlüsselverwaltungssystems anstelle dessen von Salesforce finden Sie unter [Verwenden eines externen KMS für Extraktverschlüsselungsschlüssel](https://help.tableau.com/current/online/de-de/to_external_kms_extracts.htm).

## Verschlüsselungsprozess

Der Verschlüsselungsprozess folgt einer Schlüsselhierarchie. Zuerst verschlüsselt Tableau Cloud einen Extrakt. Als Nächstes überprüft Tableau Cloud KMS, ob in seinen Schlüssel-Zwischenspeichern ein passender Datenschlüssel vorhanden ist. Wird kein Schlüssel gefunden, wird von der KMS-GenerateDataKey-API ein Schlüssel generiert, wobei die Berechtigung verwendet wird, die von der dem Schlüssel zugeordneten Schlüsselrichtlinie erteilt wird. KMS verwendet den CMK, um einen Datenschlüssel zu generieren, und gibt eine Klartextkopie und eine verschlüsselte Kopie an Tableau Cloud zurück. Tableau Cloud verwendet die Klartextkopie des Datenschlüssels, um die Daten zu verschlüsseln, und speichert die verschlüsselte Kopie des Schlüssels zusammen mit den verschlüsselten Daten.

## Aktivieren der Verschlüsselung

Nachdem Sie Verschlüsselung aktiviert haben, wird Tableau Cloud für jeden Extrakt auf Ihrer Site eine Auftrag zu dessen Verschlüsselung erstellen. Diese Aufträge haben die niedrigste Priorität. Extraktaufträge, die zu einem früheren Zeitpunkt festgelegt wurden, werden vor Aufträgen zur Verschlüsselung von Extrakten ausgeführt. Wenn zusätzliche Ressourcen vorhanden sind, führen diese Aufträge die Verschlüsselung für alle Extrakte aus, ohne aktualisiert werden zu müssen.

##### Führen Sie die folgenden Schritte durch, um die Verschlüsselung zu aktivieren.

1. Melden Sie sich bei Ihrer Tableau Cloud-Site an.
2. Wählen Sie im linken Navigationsbereich Einstellungen aus.
3. Wählen Sie die Registerkarte Sicherheit aus.
4. Wählen Sie im Abschnitt Extraktverschlüsselung die Option Extrakte verschlüsseln aus.
5. Wählen Sie Salesforce KMS verwenden aus.
6. Lesen Sie die Warnung zum Aktivieren der Verschlüsselung, und wählen Sie dann **Verschlüsselung aktivieren** aus.

**Hinweis:** Wenn Sie die Verschlüsselung einmal aktiviert haben, können Sie sie nicht mehr deaktivieren. Wenn Sie irgendwann nicht mehr über Tableau+, Tableau Enterprise oder Advanced Management verfügen sollten, können Sie Ihre verschlüsselten Extrakte zwar weiterhin verwenden, Sie können aber keine Schlüssel mehr verwalten.

## Generieren und Rotieren eines Schlüssels

Für zusätzliche Sicherheit können Sie einen Schlüssel nach dem Zeitplan Ihres Unternehmens rotieren lassen. Durch das Rotieren eines Schlüssels wird ein neuer Schlüssel basierend auf dem ursprünglichen Schlüssel erstellt.

**Hinweis:** Wenn die Aktualisierungsrate lang ist oder wenn der Extrakt nicht aktualisiert wird, wird der Extrakt mit dem letzten aktiven Schlüssel anstelle des neuen Schlüssels verschlüsselt.

##### Führen Sie die folgenden Schritte durch, um einen Schlüssel zu rotieren.

1. Wählen Sie die Registerkarte **Sicherheit** aus.
2. Wählen Sie unter **Extraktverschlüsselung** **die Option Schlüssel generieren** aus.

## Deaktivieren der Verschlüsselung

Wenn Sie die Verschlüsselung einmal aktiviert haben, können Sie sie nicht mehr deaktivieren. Wenn Sie irgendwann nicht mehr über Tableau+, Tableau Enterprise oder Advanced Management verfügen sollten, können Sie Ihre verschlüsselten Extrakte zwar weiterhin verwenden, Sie können aber keine Schlüssel mehr verwalten.

## Löschen eines Schlüssels (nicht wiederherstellbare Datenextrakte)

> [!IMPORTANT]
> 
> **Warnung:** Wenn Sie einen Schlüssel löschen, gibt es keine Möglichkeit, den Zugriff auf die Datenextrakte wiederherzustellen.

Löschen Sie den Schlüssel nur, wenn ein schwerwiegender Sicherheitsvorfall vorliegt. Nachdem Sie den Schlüssel gelöscht haben, können Sie auf Ihre Datenextrakte nicht mehr zugreifen. Alle Datenextrakte, die an dem gelöschten Schlüssel gebunden sind, werden dauerhaft nicht mehr verfügbar sein.

##### Führen Sie die folgenden Schritte durch, um einen Schlüssel zu löschen.

1. Wählen Sie die Registerkarte **Sicherheit** aus.
2. Wählen Sie unter **Extrakt****verschlüsselung** in **Aktionen** die Option **Schlüssel löschen...** aus.
3. Geben Sie im Textfeld **Schlüssel löschen** ein.
    
    > [!IMPORTANT]
    > 
    > **Warnung:** Nachdem Sie den Schlüssel gelöscht haben, können Sie auf Ihre Datenextrakte nicht mehr zugreifen. Löschen Sie den Schlüssel nur, wenn ein schwerwiegender Sicherheitsvorfall vorliegt.
4. Wählen Sie **Schlüssel löschen** oder **Abbrechen** aus.

## Überwachungsprotokolle

Sie können Überwachungsprotokolle herunterladen, um Vorgänge zu überprüfen, die an Ihren Schlüsseln durchgeführt wurden, wie beispielsweise Erstellung, Rotation, Löschung, Entschlüsselung und Download von Protokollen. Das Überwachungsprotokoll enthält außerdem die folgenden Informationen.

- Datum und Uhrzeit
- Ereignistyp
- Erfolg oder Misserfolg
- Authentifizierte Identität des aufrufenden Dienstes
- Benutzer
- Schlüsselname

## Häufig gestellte Fragen (FAQ)

Frage:

Was passiert, wenn ich meine Advanced Management-Lizenz nicht verlängern?

Antwort:

Wenn Sie die Advanced Management-Lizenz nicht verlängern, wechselt das Feature "Vom Kunden verwaltete Verschlüsselungsschlüssel" automatisch in den deaktivierten Zustand.

Frage:

Was passiert mit meinen Schlüsseldaten, wenn ich kein Tableau Cloud\-Kunde mehr bin?

Antwort:

Gemäß der Datenrichtlinie von Tableau Cloud gibt es eine Wartezeit von 90 Tagen, bevor Ihre Schlüsseldaten gelöscht werden.

Frage:

Was passiert, wenn ich in eine andere Tableau Cloud\-Region umziehe?

Antwort:

Die Schlüsseldaten befinden sich in der Salesforce KMS-Instanz, die sich in derselben Region wie Ihr Tableau Cloud\-Pod befindet. Wenn Sie in eine andere Region umziehen möchten, müssen Sie das Feature deaktivieren und zuerst Ihre Extrakte ausführen.