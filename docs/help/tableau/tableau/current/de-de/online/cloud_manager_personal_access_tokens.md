---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c92e8d29270c169577c23b79cc76c43b12cfd1b68f1ef821d5ccb8885c62575b
title: Persönliche Zugriffstoken für Tableau Cloud Manager
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/cloud_manager_personal_access_tokens.md
canonical_url: https://help.tableau.com/current/online/de-de/cloud_manager_personal_access_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 64b4088177cd8fe22e8e4a416ae22ac5e4882c233270c406406a46d3d2801431
description: Create and revoke personal access tokens to authenticate to the Tableau Cloud Manager REST API.
---
[Zum Hauptinhalt springen](#main-content)

# Persönliche Zugriffstoken für Tableau Cloud Manager

Persönliche Zugriffstoken (Personal Access Tokens, PATs) geben Ihnen die Möglichkeit, langlebige Authentifizierungstoken zu erstellen. Mithilfe von PATs können Sie sich in der TCM-REST API anmelden, ohne dass fest kodierte Anmeldeinformationen (Benutzername und Kennwort) oder interaktive Anmeldevorgänge erforderlich sind. Weitere Informationen finden Sie unter [Tableau Cloud Manager-REST API](https://help.tableau.com/current/api/cloud-manager/de-de/index.html).

> [!WARNING]
> 
> **Wichtig:** TCM-PATs können nicht zum Anmelden in der Tableau-REST API verwendet werden. Um sich bei der Tableau-REST API zu authentifizieren, müssen Sie in Tableau Cloud generierte PATs verwenden. Weitere Informationen darüber, wie PATs mit Tableau Cloud verwendet werden, finden Sie unter [Persönliche Zugangstoken](https://help.tableau.com/current/online/de-de/security_personal_access_tokens.htm).

Es wird empfohlen, PATs für automatisierte Skripte und Aufgaben zu generieren, die mit der Tableau Cloud Manager-REST API erstellt werden:

- **Sicherheit verbessern:** PATs verringern das Risiko, wenn Anmeldeinformationen kompromittiert wurden. Wenn Benutzer für automatisierte Aufgaben anstelle von Benutzernamen und Kennwort ein persönliches Zugriffstoken verwenden, können sie die negativen Auswirkungen verringern, falls Anmeldeinformationen kompromittiert werden. Wird ein PAT kompromittiert oder in einer Automatisierung verwendet, die fehlschlägt oder ein Risiko darstellt, können Sie das PAT einfach widerrufen, anstatt die Anmeldeinformationen des Benutzers zu rotieren oder zu widerrufen.
- **Automatisierung verwalten:** Ein PAT kann für jedes Skript und jede Aufgabe erstellt werden, das bzw. die ausgeführt wird. Auf diese Weise können Sie Automatisierungsaufgaben in Ihrem gesamten Unternehmen gruppieren und überprüfen. Darüber hinaus wird durch den Einsatz von PATs, zurückgesetzten Kennwörtern oder Änderungen an Metadaten (Benutzername, E-Mail-Adresse usw.) in Benutzerkonten die Automatisierung nicht so unterbrochen, wie dies der Fall ist, wenn Anmeldeinformationen in Skripten fest einprogrammiert sind.

Hinweise:

- PATs sind erforderlich, um eine Tableau Cloud Manager-REST API-Anmeldeanforderung für Tableau Cloud Manager (TCM) mit aktivierter Multi-Faktor-Authentifizierung (MFA) mit Tableau-Authentifizierung zu stellen.
- PATs werden nicht für den allgemeinen Clientzugriff auf TCM verwendet.
- PATs werden automatisch widerrufen, wenn die TCM-Authentifizierungsmethode geändert wird.
- Wenn Sie sich zum ersten Mal in der Tableau Cloud Manager-REST API anmelden, muss mithilfe der TCM-Benutzeroberfläche ein PAT erstellt werden, wie weiter unten oder in der TCM-REST API-Hilfe unter [Authentifizierung](https://help.tableau.com/current/api/cloud-manager/de-de/docs/authentication.html) beschrieben.

## Grundlegendes zu persönlichen Zugangstoken

Wenn ein persönliches Zugriffstoken (PAT) erstellt wird, wird es „gehasht“ und dann im Repository gespeichert. Nachdem das PAT gehasht und gespeichert wurde, wird das PAT-Geheimnis dem Benutzer einmalig angezeigt und ist nach dem Schließen des Dialogfeldes dann nicht mehr zugänglich. Benutzer werden deshalb angewiesen, das PAT an einen sicheren Speicherort zu kopieren und es wie ein Kennwort zu handhaben.

Wenn das PAT zur Laufzeit verwendet wird, vergleicht TCM das vom Benutzer vorgelegte PAT mit dem Hashwert, der im Repository gespeichert ist. Wird eine Übereinstimmung festgestellt, wird eine authentifizierte Sitzung gestartet. Im Kontext von Autorisierung verfügt die TCM-Sitzung, die mit einem PAT authentifiziert ist, über dieselben Zugriffsrechte und Berechtigungen wie der PAT-Eigentümer.

### Informationen zur Ablaufzeit von PATs

Persönliche Zugriffstoken (PATs) laufen ab, wenn sie 15 aufeinander folgende Tage lang nicht verwendet werden, oder zu dem Zeitpunkt, den der beim Erstellen des PATs ausgewählte Token-Ablaufwert vorgibt – je nachdem, was zuerst eintritt.

Nach dem Verfall können PATs nicht mehr zur Authentifizierung verwendet werden, und sie werden auf der Seite Eigene Kontoeinstellungen des Cloud-Administrators entfernt.

## Aufgaben zum Verwalten von PATs des Cloud-Administrators

### Erstellen eines PAT

Bei diesem Verfahren müssen Sie ein Geheimnis in eine Datei kopieren. Das Geheimnis ist die Zeichenfolge, die Sie in Ihre Automatisierungsskripte eintragen, und wird zum Authentifizieren in Tableau Cloud Manager (TCM) verwendet. Behandeln Sie das Geheimnis wie ein Kennwort: Schützen Sie das Geheimnis und teilen Sie es nicht mit anderen.

Gehen Sie wie folgt vor, um ein PAT zu erstellen:

1. Melden Sie sich in TCM als Cloud-Administrator an.
2. Klicken Sie oben auf einer Seite auf Ihr Profilbild oder Ihre Initialen und wählen Sie dann Eigene Kontoeinstellungen aus.
3. Klicken Sie unter Persönliche Zugriffstoken auf Token erstellen.
4. Geben Sie einen aussagekräftigen Namen für Ihr Token in das Feld Tokenname ein.
5. Wählen Sie ein Ablaufdatum für das Token aus und klicken Sie auf Token erstellen.
6. Klicken Sie im Dialogfeld „Persönliches Zugriffstoken“ auf Geheimnis kopieren.
    
    ![](/tableau/current/de-de/online/de-de/Img/pats_secret.png)
7. Fügen Sie das Geheimnis in eine Datei ein und speichern Sie diese an einem sicheren Ort.
8. Klicken Sie auf Fertig, wenn Sie fertig sind.

**Hinweis:** Ein Benutzer kann bis zu 104 PATs haben.

### Widerrufen eines PAT

Cloud-Administratoren können ihr PAT auf ihrer Seite „Eigene Kontoeinstellungen“ mit den folgenden Schritten widerrufen:

1. Melden Sie sich in TCM als Cloud-Administrator an.
2. Klicken Sie oben auf einer Seite auf Ihr Profilbild oder Ihre Initialen und wählen Sie dann Eigene Kontoeinstellungen aus.
3. Suchen Sie unter dem Abschnitt Persönliche Zugriffstoken das PAT, das Sie widerrufen möchten, und klicken Sie dann auf Token widerrufen.
4. Klicken Sie im Dialogfeld „Löschen“ auf Löschen.