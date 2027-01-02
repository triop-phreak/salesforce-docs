---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d0e77c0363d8dc753a9a32a0ffdd49085fdc54352f0462b5699554eef7342a35
title: Konfigurieren von Tableau Lightning-Webkomponenten und Single Sign-On (SSO) mit Token-Authentifizierung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/lwc_seamless_auth.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/lwc_seamless_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3d8d1383555ba5239d4ebc28bb4abd4dba8e20421013d71f0afe1ea82b9ba0b4
description: Configure Tableau Lightning web components and SSO with token authentication.
products:
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von Tableau Lightning-Webkomponenten und Single Sign-On (SSO) mit Token-Authentifizierung

Mithilfe von Tableau Lightning-Webkomponenten (LWC) können Salesforce-Kunden Tableau-Ansichten und Tableau Pulse-Metriken auf Salesforce Lightning-Seiten per Drag-and-Drop verschieben.

- Mit der Tableau-Ansichtskomponente können Sie eingebettete Ansichten von Tableau Cloud oder Tableau Server hinzufügen.
- Mit der Tableau Pulse-Komponente können Sie eingebettete Tableau Pulse-Metriken von Tableau Cloud hinzufügen.

Mit der nahtlosen Tableau LWC-Authentifizierung können Sie Tableau-Inhalte mithilfe von vertrauenswürdigen Token einer verbundenen App anzeigen, ohne sich anmelden zu müssen. Die nahtlose Authentifizierung ist für Tableau View LWC optional und für Tableau Pulse LWC erforderlich.

> [!IMPORTANT]
> 
> **Wichtig**:  
> • [Salesforce-Konsole](https://help.salesforce.com/s/articleView?id=sf.console2_about.htm&type=5)\-Apps unterstützen die Verwendung von Tableau Lightning-Webkomponenten nicht.  
> • Falldatensatzseiten unterstützen nicht die Verwendung von Tableau Lightning-Webkomponenten mit Chatter-E-Mails.

## Hinzufügen einer vertrauenswürdigen URL

Die Tableau-Ansicht oder Pulse-URL, die Sie zu Ihrer Lightning-Seite hinzufügen möchten, muss als vertrauenswürdige URL hinzugefügt werden.

1. Wählen Sie in Ihrer Salesforce-App rechts oben das Zahnrad und dann Setup (Einrichtung) aus.
2. Geben Sie im linken Navigationsbereich "Trusted URLs" (Vertrauenswürdige URLs) in die Leiste zur Schnellsuche ein.
3. Wählen Sie die Seite mit den Einstellungen für Trusted URLs aus.
4. Wählen Sie New Trusted URL (Neue vertrauenswürdige URL) aus.
5. Geben Sie einen API-Name und eine URL ein, indem Sie den Anweisungen auf der Einstellungsseite folgen. **Hinweis**: Die URL muss mit https:// beginnen.
6. Wählen Sie für "CSP Context" (CSP-Kontext) die Option All (Alle) aus.
7. Aktivieren Sie für "CSP Directives" (CSP-Richtlinien) alle Kontrollkästchen.
8. Wählen Sie Save (Speichern) aus.

## Aktivieren der nahtlosen Authentifizierung für Tableau-LWCs

Tableau View- und Tableau Pulse-LWCs sind ohne Konfiguration im Lightning App Builder verfügbar. Für die Funktion von Tableau Pulse LWC ist allerdings eine Token-Authentifizierung erforderlich.

### Konfigurieren von Salesforce-Einstellungen

Die folgenden Schritte müssen nur einmal von einem Salesforce\-Administrator durchgeführt werden:

1. Wählen Sie in Ihrer Salesforce\-App das Zahnrad in der rechten oberen Ecke aus und wählen Sie dann Setup aus.
2. Geben Sie im linken Navigationsbereich "Tableau" in die Leiste zur Schnellsuche ein.
3. Wählen Sie die Seite mit den Einstellungen für Tableau-Einbettung aus.
4. Aktivieren Sie das Kontrollkästchen Tokenbasierte Single Sign-On-Authentifizierung aktivieren.
    
    **Hinweis**: Dieses Kontrollkästchen muss aktiviert sein, um Tableau Pulse LWC zu konfigurieren. Sie können sich für Tableau View LWC entscheiden, keine Token-Authentifizierung einzurichten, und sich stattdessen beim Laden der Komponente manuell anmelden.  
      
    Um Tableau View LWC auf Mobilgeräten verwenden zu können, müssen Sie die tokenbasierte Authentifizierung aktivieren und eine nahtlose Authentifizierung einrichten.
5. Legen Sie als Feld der Tableau-Benutzeridentität ein Benutzerfeld auf Organisationsebene fest, um den Benutzer in Tableau zu authentifizieren. Wählen Sie das Salesforce-Benutzerfeld aus, das dem Tableau-Benutzernamen entspricht. Im Dropdown-Menü wird der Feldwert für den aktuellen Benutzer angezeigt. Wenn kein Wert definiert ist, wird "Null" angezeigt. Wenn keines der Benutzerfelder mit dem Tableau-Benutzernamen übereinstimmt, wählen Sie ein leeres Feld aus (z. B. Federation ID oder ein benutzerdefiniertes Feld). Füllen Sie dann das leere Feld mit dem Tableau-Benutzernamen Ihrer Benutzer aus.
    
    **Hinweis:** Die Feldeinstellung der Tableau-Benutzeridentität gilt für alle Benutzer und muss nicht individuell festgelegt werden.
6. Speichern Sie Ihre Änderungen.
7. Wenn Sie der Tableau-Administrator sind, lassen Sie die Registerkarte für Salesforce-Einstellungen Tableau Embedding (Tableau-Einbettung) geöffnet, während Sie im nächsten Abschnitt die Tableau-Einstellungen konfigurieren. Wenn Sie nicht der Administrator sind, teilen Sie die Issue URL (Aussteller-URL) und den JWKS-URI mit Ihrem Tableau-Administrator.

> [!TIP]
> 
> **Tipp**: Die Einstellung des Tableau-Benutzeridentitätsfelds gilt für alle Benutzer und muss nicht individuell festgelegt werden.

### Konfigurieren der Tableau-Einstellungen

Öffnen Sie auf einer Registerkarte die Einstellungsseite für die Tableau-Einbettung in Ihrer Salesforce\-Organisation. Gehen Sie auf einer anderen Registerkarte zu Ihrer Tableau-Site und befolgen Sie diese Anweisungen, um die Connected App einzurichten.

Führen Sie für Tableau Server die folgenden Schritte aus:

1. Melden Sie sich als Tableau Server-Administrator bei der Weboberfläche von TSM (Tableau Services Manager) an.
2. Navigieren Sie zu Benutzeridentität und -zugriff und wählen Sie dann die Registerkarte Autorisierungsserver.
3. Aktivieren Sie das Kontrollkästchen für OAuth-Zugriff für eingebettete Inhalte aktivieren.
4. Geben Sie die Issue URL (Aussteller-URL) und den JWKS-URI ein, die Sie auf der Organisationseinstellungsseite für die Tableau-Einbettung von Salesforce finden. Verwenden Sie die Schaltfläche Kopieren auf der Seite mit den Salesforce-Organisationseinstellungen, um den Wert der Aussteller-URL zu kopieren, und fügen Sie ihn dann in die TSM-Weboberfläche ein. Wiederholen Sie diesen Vorgang für den Wert des JWKS-URI.

**Anmerkung**: Das JWKS-URI-Feld ist in der TSM-Weboberfläche als optional gekennzeichnet. Dieser Wert ist jedoch erforderlich, um die nahtlose Tableau LWC-Authentifizierung nutzen zu können. Tableau Server muss in der Lage sein, den JWKS-URI zu erreichen, damit eine nahtlose Authentifizierung ordnungsgemäß erfolgen kann.

6. Wählen Sie Ausstehende Änderungen speichern aus.
7. Wählen Sie rechts oben auf der Seite Ausstehende Änderungen und dann Änderungen übernehmen und neu starten aus, um Tableau Server zu beenden und neu zu starten.

Weitere Informationen finden Sie unter [Registrieren Ihres EAS bei Tableau Server](https://help.tableau.com/current/server/de-de/connected_apps_eas.htm#step-2-register-your-eas-with--tableau-server).

Führen Sie für Tableau Cloud die folgenden Schritte aus:

1. Öffnen Sie die Seite Einstellungen in Tableau und wählen Sie die Registerkarte Verbundene Apps aus.
2. Wählen Sie im Dropdown-Menü "Neue verbundene App" die Option OAuth 2.0-Vertrauensstellung aus.
3. Geben Sie im Dialogfeld "Verbundene App" die Issue URL (Aussteller-URL) und den JWKS-URI ein, die Sie auf der Salesforce\-Organisationseinstellungsseite zur Tableau-Ansichtseinbettung finden. Verwenden Sie die Schaltfläche Kopieren auf der Seite mit den Salesforce\-Organisationseinstellungen für den Wert der Aussteller-URL und fügen Sie ihn dann in die Tableau-Einstellungsseite ein. Wiederholen Sie diesen Vorgang für den Wert des JWKS-URI.

> [!IMPORTANT]
> 
> **Wichtig:** Im Dialogfeld "Verbundene App erstellen" wird das Feld "JWKS-URI" als optional angegeben. Dieser Wert ist jedoch erforderlich, um die nahtlose Tableau LWC-Authentifizierung verwenden zu können.

5. Aktivieren Sie das Kontrollkästchen Verbundene App aktivieren.
6. Wählen Sie Erstellen aus.

**Anmerkung:** Die verbundene App wird als externer Autorisierungsserver bezeichnet.

Weitere Informationen finden Sie unter [Registrieren Ihres EAS bei Tableau Cloud](https://help.tableau.com/current/online/de-de/connected_apps_eas.htm?_gl=1*1rfpjn7*_ga*NDAxMzE5Mi4xNjg5ODczMzE5*_ga_8YLN0SNXVS*TmVlZHMgR1RNIENvbmZpZ3VyYXRpb24uMi4xLjE2ODk4ODkwMDAuMC4wLjA.#step-2-register-your-eas-with--tableau-cloud).

Wenn Sie eine Hostzuordnung für diese Site erstellen möchten, lassen Sie die Registerkarte "Verbundene Apps" geöffnet. Um die Hostzuordnungsfelder im folgenden Abschnitt auszufüllen, können Sie die URL für diese Seite und die Schaltfläche "Site-ID kopieren" verwenden.

## Zulassen der Erfassung von Benutzerattributen (nur Tableau Cloud)

Um [Benutzerattributfunktionen](https://help.tableau.com/current/online/de-de/lwc_uaf.htm) mit Tableau LWCs verwenden zu können, müssen Sie den Zugriff in Authentifizierungsworkflows aktivieren.

1. Öffnen Sie die Tableau-Seite Einstellungen und wählen Sie die Registerkarte Authentifizierung aus.
2. Navigieren Sie zu dem Abschnitt Benutzerzugriff in Authentifizierungsworkflows steuern.
3. Aktivieren Sie das Kontrollkästchen für Erfassung von Benutzerattributen in Authentifizierungsworkflows aktivieren.

## Einrichten oder Bearbeiten der Hostzuordnung

Beim Einrichten von Tableau LWC ist es wichtig zu verstehen, wie Hostzuordnung und Site-IDs funktionieren und wie sich Authentifizierungsoptionen auf die Konfiguration auswirken.

Hostzuordnung ist optional, aber für Erstbenutzer ein nützliches Feature, da sie es Benutzern ermöglicht, die Eingabe einer Site-ID im Komponentenfenster zu vermeiden. Im Wesentlichen wird dabei eine bestimmte Tableau-Site der zugehörigen Site-ID zugeordnet, sodass, wenn jemand einer Ansicht von einer Site mit einer vorhandenen Hostzuordnung einbettet, die Site-ID nicht manuell eingegeben werden muss. Wenn sowohl Hostzuordnung als auch eine Site-ID angegeben sind, hat Hostzuordnung Vorrang.

Bei Authentifizierung:

- Bei **Tableau Server-weiter Authentifizierung** sollte nicht automatisch eine Site-ID hinzugefügt werden.
- Bei **Tableau-Site-weiter Authentifizierung** sollte eine Site-ID hinzugefügt werden, um einen ordnungsgemäßen Zugriff sicherzustellen.

Befolgen Sie diese Schritte, um eine Hostzuordnung zu erstellen oder zu bearbeiten.

### Erstellen einer neuen Hostzuordnung

1. Wählen Sie in Ihrer Salesforce-App rechts oben das Zahnrad und dann Setup (Einrichtung) aus.
2. Geben Sie im linken Navigationsbereich "Tableau" in die Leiste zur Schnellsuche ein.
3. Wählen Sie die Seite mit den Einstellungen für Tableau-Einbettung aus.
4. Wählen Sie im Abschnitt "Tableau Host Mapping" die Option Neu erstellen aus.
5. Geben Sie die Hostzuordnungsdetails ein:
    
    1. **Tableau-Site-URL**: Geben Sie eine URL für die Tableau-Site ein, die Sie zuordnen möchten. Die URL sollte den Site-Namen enthalten, es sei denn, es handelt sich um eine lokale Installation, die die Standard-Site verwendet.
        
        Tableau-Site-URLs sollten wie folgt aussehen:
        
        - `https://<CloudPOD>.online.tableau.com/#/site/SITENAME/`
        - `https://<CloudPOD>.online.tableau.com/#/site/SITENAME/Home`
        - `https://<CloudPOD>.online.tableau.com/#/site/SITESAML/connectedApplications`
    2. **Tableau-Site-ID**: Geben Sie die Site-ID für die Tableau-Site ein, die Sie zuordnen möchten. Sie können die Schaltfläche "Site-ID kopieren" auf der Einstellungsseite "Verbundene App" oder im Dialogfeld "Freigeben" verwenden.
    3. **Tableau-Site-Hosttyp**: Wählen Sie entweder Tableau Cloud, Tableau Server (EAS auf Site-Ebene) oder Tableau Server (sserverweites EAS) aus.
    
    **Hinweis**: Wenn Sie eine Hostzuordnung für diese Site erstellen möchten, lassen Sie die Registerkarte "Verbundene Apps" geöffnet. Um die Hostzuordnungsfelder im folgenden Abschnitt auszufüllen, können Sie die URL für diese Seite und die Schaltfläche "Site-ID kopieren" verwenden.
6. Wählen Sie Speichern aus. Wenn Sie ohne Speichern zur Seite mit den Tableau-Einbettungseinstellungen zurückkehren möchten, wählen Sie die Option Abbrechen aus.

### Bearbeiten einer Hostzuordnung

**Hinweis**: Wenn Sie Hostzuordnungen aus einer Zeit vor Version 254.10 gespeichert haben, müssen Sie den Tableau-Hosttyp aktualisieren. Weitere Informationen und Anweisungen zur Behebung finden Sie unter [Aktualisieren des Hosttyps für gespeicherte Tableau-Hostzuordnungen](#Update).

Sie können die Site-ID und den Hosttyp für eine vorhandene Zuordnung aktualisieren. Wenn Sie die Site-URL ändern müssen, löschen Sie die vorhandene Zuordnung und erstellen Sie dann eine neue mit der richtigen URL.

1. Wählen Sie auf der Einstellungsseite "Tableau Embeddings" der Salesforce-App neben einer vorhandenen Hostzuordnung die Option "Bearbeiten" aus.
2. Bearbeiten Sie die Felder Tableau-Site-ID oder Hosttyp der Tableau-Site nach Bedarf.
3. Wählen Sie Speichern aus. Wenn Sie ohne Speichern zur Seite mit den Tableau-Einbettungseinstellungen zurückkehren möchten, wählen Sie die Option Abbrechen aus.

## Erstellen von Definitionen für Benutzerattributansprüche

Sie können Benutzerattributfunktionen (User Attribute Functions, UAF) mit Ihren Tableau View- und Pulse Lightning-Webkomponenten (LWC) nutzen, um spezifische Daten basierend auf den Attributen des Benutzers anzuzeigen, der eine Visualisierung anzeigt. Weitere Informationen finden Sie unter [Nutzen von Benutzerattributfunktionen (UAF) mit Tableau Lightning-Webkomponenten](https://help.tableau.com/current/online/de-de/lwc_uaf.htm).

## Hinzufügen von Tableau-LWC zu einer Lightning-Seite mithilfe des Lightning-Anwendungsgenerators

Tableau-LWC sind nur auf App-, Home- und Record-Lightning-Seiten verfügbar. Weitere Informationen zu Lightning-Seitentypen und zur Verwendung des Lightning-Anwendungsgenerators finden Sie unter Lightning-Anwendungsgenerator in der Salesforce-Hilfe.

**Hinweis:** Falldatensatzseiten unterstützen die Verwendung von Tableau Lightning-Webkomponenten mit Chatter-E-Mails nicht.

Führen Sie die folgenden Schritte aus, um einer vorhandenen Lightning-Seite eine Tableau-Ansicht oder Tableau Pulse LWC hinzuzufügen:

1. Navigieren Sie zu der Lightning-Seite, die Sie bearbeiten möchten.
2. Wählen Sie rechts oben das Zahnradsymbol aus.
3. Wählen Sie "Seite bearbeiten" aus.
4. Fahren Sie unten mit dem Abschnitt **Hinzufügen von Tableau-LWC zu einer Lightning-Seite** fort.

Führen Sie die folgenden Schritte aus, um einer neuen Lightning-Seite eine Tableau-Ansicht oder Tableau Pulse LWC hinzuzufügen:

1. Wählen Sie in Ihrer Salesforce-App rechts oben das Zahnrad und dann Setup (Einrichtung) aus.
2. Geben Sie im linken Navigationsbereich "Lightning-Anwendungsgenerator" in die Leiste zur Schnellsuche ein.
3. Wählen Sie die Seite zum Einrichten des Lightning-Anwendungsgenerators aus.
4. Wählen Sie Neu aus.
5. Wählen Sie den Seitentyp aus, den Sie erstellen möchten. Tableau-LWC sind auf App-, Home- und Record-Seiten verfügbar.
6. Wählen Sie Weiter aus.
7. Geben Sie einen Namen ein, wählen Sie ein Layout für die neue Seite aus und wählen Sie dann Fertig aus.

### Hinzufügen von Tableau LWC zu einer Lightning-Seite

1. Ziehen Sie aus der Komponentenliste links auf der Seite die Tableau-Ansichts- oder Tableau Pulse-Komponente per Drag-and-Drop auf die Seite.
2. Konfigurieren Sie die LWC:
    - [Konfigurieren einer Tableau View Lightning-Webkomponente](https://help.tableau.com/current/online/de-de/lwc_tableau_view.htm)
    - [Konfigurieren einer Tableau Pulse Lightning-Webkomponente](https://help.tableau.com/current/online/de-de/lwc_tableau_pulse.htm)

### Speichern und Aktivieren der Seite

1. Wenn Sie mit dem Hinzufügen und Konfigurieren einer Tableau-Ansichts- oder Tableau Pulse-LWC fertig sind, wählen Sie Speichern aus.
2. Wenn Sie eine neue Seite erstellt haben, werden Sie aufgefordert, die Seite zu aktivieren, damit sie für Benutzer sichtbar ist. Wählen Sie Aktivieren aus.
3. Geben Sie auf der Registerkarte Seiteneinstellungen der Aktivierungsseite einen Namen ein, wählen Sie ein Symbol und legen Sie Ihre Sichtbarkeitseinstellung fest.
4. (Optional) Auf der Registerkarte Lightning Experience der Aktivierungsseite können Sie die Seite zu verschiedenen Lightning Experience-Apps hinzufügen.
5. (Optional): Auf der Registerkarte Mobile Navigation der Aktivierungsseite können Sie die Seite zum mobilen Navigationsmenü hinzufügen.
6. Wählen Sie Speichern aus.

## Zusammensetzbare Tableau Lightning-Webkomponente

Die Tableau Lightning-Webkomponente (LWC) ist jetzt zusammensetzbar, sodass sie in benutzerdefinierte Lightning-Webkomponenten eingebettet werden kann, was flexiblere Seitenlayouts ermöglicht.

Auf diese Weise können Entwickler Tableau-Visualisierungen als Teil größerer, benutzerdefinierter Erlebnisse in Salesforce integrieren, anstatt sich darauf zu beschränken, diese eigenständig auf einer Seite zu platzieren. Die Komponente kann in anderen LWCs verwendet und basierend auf Anwendungslogik dynamisch gerendert werden.

Wenn Sie Tableau LWC in einem zusammensetzbaren Kontext verwenden, stellen Sie sicher, dass alle erforderlichen Konfigurationen für eine nahtlose Authentifizierung weiterhin vorhanden sind, einschließlich:

- Konfiguration verbundener Apps
- Vertrauenswürdige URLs
- JWT-Authentifizierungseinstellungen
- Konfiguration von Hostzuordnung und Benutzerattributfunktion (User Attribute Function, UAF)

Die zusammensetzbare Verwendung folgt den gleichen Authentifizierungs- und Datenzugriffsmustern wie die Standardnutzung.

## Einbetten mehrerer Tableau-Ansichten

Sie können mehr als eine Tableau-Ansicht auf einer Salesforce Lightning-Seite einbetten, solange alle Ansichten von derselben Site stammen. Tableau unterstützt nur eine einzelne Sitzung, und diese ist sitespezifisch. Die zuletzt gewährte Sitzung löscht die vorherige.

Um Tableau-Ansichten von mehreren Sites einzubetten, müssen Sie eine separate, sitespezifische Lightning-Seite erstellen.

## Tableau LWC Single Sign-On für Mobilgeräte

**Hinweis:** Tableau View- und Pulse-LWCs sind für iOS 17.2.1 und höher verfügbar.

Berücksichtigen Sie die folgenden Best Practices, um Probleme für mobile Benutzer zu vermeiden:

- Lightning-Seitentyp: Mobile Benutzer können auf App-Seiten und Datensatzseiten zugreifen, jedoch nicht auf Homepage-Seiten.  
    
    **Anmerkung:** Datensatzseiten müssen einem bestimmten Datensatztyp zugeordnet sein.
- Wenn Sie dieselbe Seite sowohl für Desktop- als auch für mobile Benutzer verwenden, wählen Sie Aktivierung, um zu überprüfen, ob die Lightning-Seite als Organisationsstandard für sowohl Desktop- als auch Mobiltelefon-Formfaktoren eingerichtet ist.
- Erwägen Sie die Erstellung separater Lightning-Seiten für Desktop- und Mobilgeräte, um ein maßgeschneidertes visuelles Erlebnis zu bieten. Die Höhe der Tableau-Ansichtskomponente ist fix und passt sich nicht dynamisch an unterschiedliche Bildschirmgrößen an.
- Um einer Ansicht eine Bildlaufleiste hinzuzufügen, wählen Sie aus dem Eigenschaftenbereich der Tableau-Ansichtskomponente Symbolleiste anzeigen.
- Wählen Sie für den App-Seitentyp die Option Aktivierung und dann die Registerkarte Lightning Experience (Lightning-Erlebnis) aus. Fügen Sie Ihre Seite zur LightningBolt-Liste hinzu, damit die Seite auf Mobilgeräten leichter gefunden werden kann.
- Auf Mobilgeräten blockiert iOS standardmäßig den siteübergreifenden Datenverkehr. Öffnen Sie Ihre Mobilgeräte-Einstellungen, wählen Sie Salesforce-Einstellungen aus und aktivieren Sie Allow Cross-Website Tracking (Websiteübergreifendes Tracking zulassen). Weitere Informationen finden Sie unter [Aktivieren des websiteübergreifenden Trackings](https://help.salesforce.com/s/articleView?id=sf.branded_apps_cross_site_tracking.htm&type=5).

## Fehlerbehebung bei Tableau LWC SSO mit Token-Authentifizierung

### Aktualisieren des Hosttyps für gespeicherte Tableau-Hostzuordnungen

Wenn Sie Hostzuordnungen aus einer Zeit vor Version 254.10 gespeichert haben, müssen Sie den Tableau-Hosttyp aktualisieren.

1. Überprüfen Sie auf der Einstellungsseite Tableau-Einbettung, ob Ihre gespeicherten Hostzuordnungen einen der folgenden Tableau-Hosttypen aufweisen: Tableau Cloud, Tableau Server (serverweites EAS) oder Tableau Server (EAS auf Site-Ebene).
2. Wenn die Zuordnung einen anderen Tableau-Hosttyp hat (z. B. TABLEAU\_CLOUD oder TABLEAU\_SERVER), wählen Sie Bearbeiten aus, um die Hostzuordnung zu bearbeiten.
3. Wählen Sie auf der Seite „Tableau-Hostzuordnung bearbeiten“ die entsprechende Einstellung aus der Dropdown-Liste „Tableau-Site-Hosttyp“ und dann Speichern aus.
4. Wiederholen Sie die Schritte 1–3 nach Bedarf für alle gespeicherten Zuordnungen.

### Überprüfen der Salesforce- und Tableau-Konfiguration

1. Stellen Sie sicher, dass die Werte von Issuer URL (Aussteller-URL) und JWKS-URI in den Salesforce- und Tableau-Einstellungen übereinstimmen und der JWKS-URI mit id/keys endet.
    
    - Öffnen Sie für Tableau Cloud die Seite "Salesforce Settings Tableau Embedding" (Salesforce-Einstellungen – Tableau-Einbettung) in einer Registerkarte. Öffnen Sie in einer anderen Registerkarte die Registerkarte "Tableau Settings Connected Apps" (Tableau-Einstellungen – Verbundene Apps). Wählen Sie in der Registerkarte "Verbundene Apps" die Option Externer Autorisierungsserver und dann Bearbeiten aus. Stellen Sie sicher, dass die Werte von Issuer URL (Aussteller-URL) und der JWKS-URI übereinstimmen und der JWKS-URI mit "id/keys" endet.
    - Öffnen Sie für Tableau Server auf einer Registerkarte die Seite "Salesforce Settings Tableau Embedding" (Salesforce-Einstellungen – Tableau-Einbettung). Melden Sie sich bei der TSM-Weboberfläche (Tableau Services Manager) an, navigieren Sie zu Benutzeridentität und -zugriff und öffnen Sie dann die Registerkarte Autorisierungsserver.
2. Überprüfen der Hostzuordnung: Wenn Sie eine Hostzuordnung gespeichert haben, überprüfen Sie, ob sie die richtige Site-ID und den richtigen Hosttyp hat.

### Überprüfen des JWT-Tokens

Wählen Sie im Eigenschaftseditor der Tableau View Lightning-Webkomponente den Fehlersuch-Modus (Debug Mode) aus, um zu überprüfen, ob das JWT-Token ordnungsgemäß funktioniert.

1. Öffnen Sie die Konsolenprotokolle und kopieren Sie das Token.
2. Gehen Sie zur Website [jwt.io](https://jwt.io/) und fügen Sie das Token in das Feld Encoded (Codiert) ein.
3. Überprüfen Sie Folgendes:

- Das Subjekt ("sub") entspricht dem Tableau-Benutzernamen.
- Für Tableau Cloud und Tableau Server (EAS auf Site-Ebene) ist die Zielgruppe („aud“) „tableau: {site ID}“.  
    Für Tableau Server (serverweites EAS) lautet die Zielgruppe („aud“) „tableau“.
- Der Geltungsbereich ("scp") umfasst sowohl “tableau:views:embed” als auch “tableau:insights:embed”.
- Der EAS-Server des Ausstellers ("iss") ist korrekt.

### Überprüfen der Seitenaktivierung

Manchmal erstellt ein Benutzer eine Lightning-Seite, ohne sie zu aktivieren oder zuzuweisen. Als Folge ist sie für Benutzer nicht auffindbar. Wählen Sie Aktivierung aus, um zu überprüfen, ob die Lightning-Seite als der Organisationsstandard für die vorgesehenen Formfaktoren eingerichtet ist.

> [!TIP]
> 
> **Tipp:** Bei der Fehlerbehebung ist es hilfreich, eine Rich-Text-Komponente per Drag-and-Drop auf Ihre Seite zu ziehen. Fügen Sie eine kurze Beschreibung des Seitentyps und der einzubettenden Ansichts-URL hinzu. Dadurch können Sie sicher sein, dass die vom Endbenutzer betrachtete Seite die vom Administrator bearbeitete Seite ist.

### Prüfen, ob Tableau View LWC ohne nahtlose Authentifizierung funktioniert (nur Tableau View LWC)

1. Deaktivieren Sie auf Ihrer Lightning-Seite im Bereich „Tableau-Ansicht“ das Kontrollkästchen für SSO aktivieren, und speichern Sie die Änderungen.
2. Vergewissern Sie sich, dass das Feld Site-ID für Tableau Server leer ist.
3. Wenn Sie auf einer anderen Registerkarte bei Tableau angemeldet sind, melden Sie sich ab. Stellen Sie sicher, dass Sie bei der Navigation zur Ansichts-URL zur Tableau-Anmeldeseite weitergeleitet werden. Melden Sie sich nicht an.
4. Navigieren Sie zur Seite "Lightning". Die Tableau View LWC sollte eine Schaltfläche zum Anmelden bei Tableau anzeigen.
5. Wählen Sie Bei Tableau anmelden aus und geben Sie dann Ihre Tableau-Anmeldeinformationen ein, um sich anzumelden.  
    **Hinweis**: Wenn die Ansicht nicht geladen wird, deutet dies auf ein umfassenderes Problem mit der Authentifizierung bei Tableau hin.

### Fehler: LWC-Komponentenversion wird nicht mehr unterstützt (nur Tableau View LWC)

Zur Behebung dieses Fehlers gehen Sie wie folgt vor:

1. Suchen Sie in der Komponentenliste nach "Tableau" und ziehen Sie dann eine neue Tableau-Ansichts\-Komponente auf die Seite.
2. Kopieren Sie alle Eigenschaften aus dem Tableau-Ansichtsbereich für die alte Komponente in die neue Komponente.
3. Wählen Sie das Löschsymbol auf der alten Komponente.

### Fehler: Um Tableau Pulse LWC zu aktivieren, wenden Sie sich bitte an Ihren Salesforce-Administrator, um die nahtlose Authentifizierung für Tableau zu konfigurieren (nur Tableau Pulse LWC).

Um diesen Fehler zu beheben, befolgen Sie die Schritte auf dieser Seite, um **die nahtlose Authentifizierung für Tableau LWCs zu aktivieren**.

## Siehe auch

[Fehlerbehebung bei verbundenen Apps](https://help.tableau.com/current/online/de-de/connected_apps_troubleshoot.htm#)

[Registrieren eines EAS, um SSO für eingebettete Inhalte zu ermöglichen](https://help.tableau.com/current/server/de-de/connected_apps_eas.htm)