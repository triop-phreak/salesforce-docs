---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4440fa09143a225730cd43d70a785fef83f4483b9d3bca06ed22c2c31eadfe3
title: Importieren von Benutzern
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/users_import.md
canonical_url: https://help.tableau.com/current/online/de-de/users_import.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28d2c27fd4d0aeb199b2bba27ad91da20ac4c662affb4212dfab3f857a8cfa03
description: Import users to a Tableau Cloud site from a CSV file.
---
[Zum Hauptinhalt springen](#main-content)

# Importieren von Benutzern

Um das Hinzufügen von Benutzern zu einer Site zu automatisieren, können Sie eine CSV-Datei erstellen, die die Informationen der Benutzer enthält, und die Datei dann importieren. Beim Import der CSV-Datei geben Sie auch den Authentifizierungstyp des Benutzers an.

Dieses Thema richtet sich an Site-Administratoren und erläutert, wie Benutzer in eine bestimmte Site importiert werden. Informationen zum Importieren von Benutzern auf Mandantenebene in Tableau Cloud Manager als Cloud-Administrator finden Sie unter [Verwalten von Benutzern mit Tableau Cloud Manager](https://help.tableau.com/current/online/de-de/cloud_manager_users.htm).

**Hinweis:** Dieses Thema enthält die Schritte zum Importieren, wobei davon ausgegangen wird, dass Sie die CSV-Datei bereits erstellt haben. Wenn Sie die Datei noch nicht erstellt haben, finden Sie in den [Richtlinien für CSV-Importdatei](https://help.tableau.com/current/online/de-de/csvguidelines.htm) eine Liste mit Anforderungen für Dateiformate und Importoptionen.

## Hinzufügen von Benutzern aus einer CSV-Datei

1. Wenn Sie auf der Tableau Cloud\-Site angemeldet sind, wählen Sie **Benutzer** aus.
2. Klicken Sie auf Benutzer hinzufügen und dann auf Benutzer aus Datei importieren.
    
    ![Ein Site-Administrator kann Benutzer per E-Mail hinzufügen oder aus einer Datei importieren.](/tableau/current/de-de/online/de-de/Img/users_add_online.png)
    
    Welche Optionen im Dialogfeld "Benutzer importieren" angezeigt werden, richtet sich danach, wie sich die Benutzer bei der Site anmelden.
3. Wenn Sie auf der Site noch keine Authentifizierungskonfiguration erstellt oder aktiviert haben, fahren Sie mit dem nächsten Schritt fort.
    
    Wenn Sie auf der Site eine Authentifizierungskonfiguration erstellt oder aktiviert haben, können Sie den Authentifizierungstyp für die neuen Benutzer auswählen.
    
    - Wählen Sie die Authentifizierungsmethode aus, wenn Sie die Google-, OIDC-, SAML- oder Salesforce-Authentifizierung erstellt und aktiviert haben und möchten, dass sich die importierten Benutzer bei Tableau Cloud über diesen externen Identitätsanbieter (IdP) anmelden.
    - Wählen Sie Tableau mit MFA aus, wenn diese Benutzer über eine standardmäßige Authentifizierung mit Benutzernamen (E-Mail-Adresse) und Kennwort verfügen sollen.
4. Klicken Sie für Dateiname auf Durchsuchen, navigieren Sie zur CSV-Datei und klicken Sie auf **Öffnen**.
5. Zur Anzeige kontospezifischer Informationen wählen Sie Details einblenden aus.
    
    Um fortzufahren, klicken Sie auf Benutzer importieren und im letzten Dialogfeld auf Beenden.
    
    Falls ein Benutzer bereits auf der Tableau Cloud\-Site vorhanden ist und die Importdatei für diesen Benutzer eine andere Site-Rolle festlegt, wird ihm die neue Site-Rolle nach Definition in der CSV-Datei zugewiesen, selbst wenn diese restriktiver als die bisherige Site-Rolle des Benutzers ist. Dies gilt auch für bestehende Site-Administratoren.