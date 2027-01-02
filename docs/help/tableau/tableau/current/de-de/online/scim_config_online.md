---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb3ec05934c815887d2aa882747d8d5ea81a6e5d5a26cdf890b0f119c2741f52
title: SCIM
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/scim_config_online.md
canonical_url: https://help.tableau.com/current/online/de-de/scim_config_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0a75d5f61cbb830de386d6bfd202d911bbaa82458f6d78b72764b99b24385b41
description: Configure SCIM provisioning of users and groups for Tableau Cloud.
---
[Zum Hauptinhalt springen](#main-content)

# SCIM

System für die domänenübergreifende Identitätsverwaltung (SCIM) ist ein Protokoll, das die Automatisierung der Benutzer- und Gruppenbereitstellung für cloudbasierte Anwendungen wie Tableau Cloud standardisiert. Tableau Cloud unterstützt SCIM und ermöglicht Identitätsanbietern (IdPs) die zentrale Verwaltung von Benutzeridentitäten und gleichzeitig die Verwaltung von Benutzern und Gruppenmitgliedschaften in Tableau Cloud. Ein Identitätsanbieter verwendet SCIM, um sicherzustellen, dass der Zugriff zeitnah gewährt bzw. widerrufen wird und dass Tableau Cloud stets mit den Bereitstellungszuweisungen des Identitätsanbieters synchronisiert ist. Diese Art der Integration verbessert die Sicherheit und reduziert die manuelle Arbeit für Site-Administratoren in Tableau Cloud.

![Eine einfache Darstellung der Verknüpfung des Identitätsanbieters mit SCIM und Tableau Cloud.](/tableau/current/de-de/online/de-de/Img/scim_provisioning.jpg)

Im obigen Diagramm _überträgt_ der IdP Aktualisierungen an Tableau Cloud und steuert, wie oft die SCIM-Endpunkte von Tableau Cloud aufgerufen werden, um sicherzustellen, dass die Benutzer und Gruppen ordnungsgemäß gespiegelt werden.

## IdP-spezifische Konfiguration

Die weiteren Schritte in diesem Thema enthalten allgemeine Informationen, die Sie zusammen mit der Dokumentation Ihres IdP verwenden können, um SCIM für Ihre Tableau Cloud\-Site zu konfigurieren. Sie erhalten IdP-spezifische Konfigurationsschritte für die folgenden von uns unterstützten IdPs:

- [Konfigurieren von SCIM mit Microsoft Entra ID](https://help.tableau.com/current/online/de-de/scim_config_azure_ad.htm)
- [Konfigurieren von SCIM mit Okta](https://help.tableau.com/current/online/de-de/scim_config_okta.htm)
- [Konfigurieren von SCIM mit OneLogin](https://help.tableau.com/current/online/de-de/scim_config_onelogin.htm)
- [Konfigurieren von SCIM mit PingFederate](https://help.tableau.com/current/online/de-de/scim_config_pingfederate.htm)

## Übersicht über die Aktivierung der SCIM-Unterstützung

Gehen Sie wie folgt vor, um die SCIM-Integration (Cross-domain Identity Management) von Tableau Cloud mit Ihrem IdP zu aktivieren. Für diesen Vorgang benötigen Sie auch die von Ihrem IdP bereitgestellte Dokumentation. Suchen Sie nach Themen, die sich auf die Konfiguration oder Aktivierung eines Dienstanbieters für die SCIM-Bereitstellung beziehen.

**Hinweise:**

- Nach der Aktivierung von SCIM sollten die Benutzer und ihre Attribute über den IdP verwaltet werden. Änderungen, die direkt in Tableau Cloud vorgenommen werden, können zu unerwartetem Verhalten und überschriebenen Werten führen.
- Ab Januar 2025 (Tableau 2024.3):
    
    - Sie können die SAML-Authentifizierungskonfiguration auswählen, die mit SCIM verknüpft werden soll. Allerdings kann nur eine SAML-Authentifizierungskonfiguration für SCIM auf einer Site verwendet werden.
    - Die SCIM-Funktion ist nicht mehr auf den Site-Administrator beschränkt. Anders ausgedrückt können alle Site-Administratoren SCIM konfigurieren und bearbeiten.
- Ab Juni 2025 (Tableau 2025.2):
    
    - Sie können für eine Site eine oder mehrere SCIM-Konfigurationen einrichten.
    - Sie können das von Tableau generierte SCIM-Token umgehen und stattdessen ein extern generiertes JWT (über eine mit Tableau verbundene App) verwenden, um SCIM-Anfragen in Tableau Cloud zu unterstützen.
- Ab Dezember 2025 können Sie die Bereitstellung von Benutzern und Gruppen mithilfe der [Tableau SCIM-API](https://help.tableau.com/current/api/scim-api/de-de/index.html) automatisieren.
- Ab Februar 2026 (Tableau 2026.1) können Sie wählen, dass OIDC- und Google-Authentifizierung mit SCIM verknpft werden soll.
- Ab Juni 2026 (Tableau 2026.2) unterstützt die SCIM-Integration [benutzerdefinierte Domänen](https://help.tableau.com/current/online/de-de/custom_domain.htm).

### Schritt 1: Voraussetzungen erfüllen

Zum Aktivieren der SCIM-Integration in Ihre Tableau Cloud\-Site müssen folgende Anforderungen erfüllt sein:

- Site-Administratorzugriff auf die Tableau Cloud\-Site.
- Möglichkeit zur Änderung der IdP-Einstellungen für Tableau Cloud.
- Ihre Site ist bereits für die Unterstützung von SAML- oder OIDC- (oder Google)-SSO konfiguriert. Wenn Sie dies noch nicht getan haben, lesen Sie den Abschnitt [Aktivieren von SAML-Authentifizierung für eine Site oder TCM](https://help.tableau.com/current/online/de-de/saml_config_site.htm) oder [Konfigurieren von Tableau Cloud oder TCM für OpenID Connect](https://help.tableau.com/current/online/de-de/openid_auth_server_config.htm), und folgen Sie dann der Dokumentation Ihres IdP, um Tableau Cloud als Anwendung hinzuzufügen.
- Optional: Wenn Sie externe Tokengenerierung und -verwaltung verwenden, müssen Sie Folgendes sicherstellen:
    
    1. Sie haben eine verbundene App für Tableau erstellt und aktiviert. Wenn Sie dies nicht getan haben, finden Sie weitere Informationen unter [Verwenden von mit Tableau verbundenen Apps für die Anwendungsintegration](https://help.tableau.com/current/online/de-de/connected_apps.htm).
    2. Ein gültiges JWT, das die folgenden Bereiche enthält: `tableau:users:*` und `tableau:groups:*`

### Schritt 2: Aktivieren von SCIM-Unterstützung

#### In Tableau Cloud – mithilfe eines von Tableau generierten Tokens

1. Melden Sie sich als Site-Administrator bei Ihrer Tableau Cloud-Site an und wählen Sie Einstellungen > Authentifizierung aus.
2. Gehen Sie wie folgt vor:
    
    1. Klicken Sie auf der Seite Authentifizierung unter System für die domänenübergreifende Identitätsverwaltung (SCIM) auf die Schaltfläche **Neue Konfiguration**.
    2. Führen Sie im Dialogfeld Neue SCIM-Konfiguration Folgendes aus:
        
        1. Geben Sie einen Namen für die SCIM-Konfiguration ein.
        2. Kopieren Sie die Basis-URL, die in den SCIM-Einstellungen Ihres IdP verwendet werden soll.
        3. Wählen Sie im Dropdown-Menü Authentifizierung die -Authentifizierungskonfiguration aus, die mit SCIM verknüpft werden soll.
        4. Klicken Sie auf **Speichern**.
            
            **Hinweis:** Damit wird der Abschnitt SCIM-Token gefüllt.
            
            ![Eine neue SCIM-Konfiguration](/tableau/current/de-de/online/de-de/Img/scim_config_new.png)
    3. Gehen Sie unter SCIM-Token wie folgt vor:
        
        1. Klicken Sie auf die Schaltfläche Neues Geheimnis.
        2. Klicken Sie im Dialogfeld „Neues Geheimnis“ erneut auf die Schaltfläche Neues Geheimnis. Ein neu generiertes Geheimnis wird angezeigt.
            
            ![](/tableau/current/de-de/online/de-de/Img/scim_config_newsecret_newsecret.png)
        3. Kopieren Sie das Geheimnis und speichern Sie es an einem sicheren Ort.
            
            **Wichtig:**
            
            - Wenn Sie die SCIM-Konfiguration schließen, bevor Sie das Geheimnis zu den SCIM-Einstellungen Ihres IdP hinzufügen können, können Sie die SCIM-Konfiguration bearbeiten. Sie müssen jedoch erneut auf Neues Geheimnis klicken, um ein neues Geheimnis zu generieren.
            - Das Geheimnis ist an den Site-Administrator von Tableau gebunden, der die SCIM-Konfiguration erstellt hat. Wenn sich die Site-Rolle dieses Benutzers ändert oder der Benutzer kein Mitglied der Site mehr ist, wird das Geheimnis ungültig. In diesem Fall kann ein anderer Site-Administrator ein neues Geheimnis für die vorhandene SCIM-Konfiguration generieren und es den SCIM-Einstellungen des IdP hinzufügen oder eine neue SCIM-Konfiguration erstellen, um sicherzustellen, dass die Basis-URL und das Geheimnis den SCIM-Einstellungen des IdP hinzugefügt werden.
            
            ![](/tableau/current/de-de/online/de-de/Img/scim_config_secret.png)
        4. Klicken Sie auf **Schließen**.
3. Navigieren Sie zu den SCIM-Einstellungen Ihres IdP und fügen Sie die Basis-URL Tableau Cloud und das SCIM-Token in die entsprechenden Felder ein.

#### In Tableau Cloud mit einem externen Token

1. Melden Sie sich als Site-Administrator bei Ihrer Tableau Cloud-Site an und wählen Sie Einstellungen > Authentifizierung aus.
2. Gehen Sie wie folgt vor:
    
    1. Klicken Sie unter System für domänenübergreifende Identitätsverwaltung (SCIM) auf die Schaltfläche Neue Konfiguration.
    2. Führen Sie im Dialogfeld Neue SCIM-Konfiguration Folgendes aus:
        
        1. Geben Sie einen Namen für die SCIM-Konfiguration ein.
        2. Kopieren Sie die Basis-URL, die in den SCIM-Einstellungen Ihres IdP verwendet werden soll.
        3. Wählen Sie im Dropdown-Menü Authentifizierung die -Authentifizierungskonfiguration aus, die mit SCIM verknüpft werden soll.
        4. Klicken Sie auf Speichern.
            
            **Hinweis:** Dadurch wird der Abschnitt SCIM-Token gefüllt, den Sie ignorieren können.
        5. Klicken Sie auf Schließen, wenn Sie den Vorgang abgeschlossen haben.
3. Navigieren Sie zu den SCIM-Einstellungen Ihres IdP und fügen Sie die Tableau Cloud Basis-URL in das entsprechende Feld ein.

#### Im Identitätsanbieter

Nachdem Sie die Voraussetzungen erfüllt und SCIM in Tableau Cloud aktiviert haben, führen Sie die Schritte in der Dokumentation Ihres IdP aus, um die SCIM-Unterstützung bei Ihrem Identitätsanbieter (IdP) zu aktivieren. Allgemeine Informationen zu bestimmten IdPs finden Sie unter [IdP-spezifische Konfiguration](#idp_specific).

### Schritt 3: Bereitstellen von Benutzern und Gruppen

Folgen Sie der Dokumentation Ihres IdP, um Benutzer und Gruppen nach der Aktivierung der SCIM-Unterstützung bereitzustellen. Allgemeine Informationen zu bestimmten IdPs finden Sie unter [IdP-spezifische Konfiguration](#idp_specific).

Sie können die Bereitstellung von Benutzern und Gruppen auch mithilfe der [Tableau SCIM-API](https://help.tableau.com/current/api/scim-api/de-de/index.html)automatisieren.

#### Unterstützte Benutzerattribute

Wenn Sie Benutzer und Gruppen über SCIM bereitstellen, berücksichtigt Tableau Cloud eine Reihe von Attributen, die vom IdP gesendet werden.Andere vom IdP gesendete Attribute werden ignoriert und nicht in Tableau gespeichert oder aktualisiert.

| SCIM-Aktion | Von Tableau berücksichtigte Attribute |
| --- | --- |
| Benutzer erstellen | `userName`, `siteRoles` |
| Benutzer aktualisieren | `siteRoles`, `active` („true“ oder „false“) |
| Gruppe erstellen | `displayName` |
| Gruppe aktualisieren | `displayName`, `members`, `minimumSiteRole` |

**Hinweise:** 

- In Tableau Cloud ist das Attribut `userName` die E-Mail-Adresse.Das Attribut `emails` wird jedoch nicht unterstützt und daher ignoriert.
- Wenn `siteRoles` nicht enthalten ist, wird der Benutzer in Tableau mit der Site-Rolle _Viewer_ erstellt.

## Ersetzen eines von Tableau generierten SCIM-Tokens

Wenn Sie Ihr von Tableau generiertes SCIM-Token ersetzen müssen, führen Sie die folgenden Schritte aus, um ein neues Geheimnis für die vorhandene SCIM-Konfiguration zu generieren.

**Hinweis:** Um ein neues Token für eine vorhandene SCIM-Konfiguration zu generieren, müssen Sie der Site-Administrator sein, der die SCIM-Konfiguration erstellt hat.

1. Navigieren Sie in Tableau Cloud zu Einstellungen > Authentifizierung.
2. Wählen Sie unter System für domänenübergreifende Identitätsverwaltung (SCIM) neben der SCIM-Konfiguration die Option **Aktionen** > **Konfiguration bearbeiten** aus.
3. Gehen Sie unter „SCIM-Token“ wie folgt vor:
    
    1. Klicken Sie auf die Schaltfläche Neues Geheimnis.
    2. Klicken Sie im Dialogfeld „Neues Geheimnis“ erneut auf die Schaltfläche Neues Geheimnis. Ein neu generiertes Geheimnis wird angezeigt.
    3. Kopieren Sie das Geheimnis und speichern Sie es an einem sicheren Ort.
        
        **Wichtig:**
        
        - Wenn Sie die SCIM-Konfiguration schließen, bevor Sie das Geheimnis zu den SCIM-Einstellungen Ihres IdP hinzufügen können, können Sie die SCIM-Konfiguration bearbeiten. Sie müssen jedoch erneut auf Neues Geheimnis klicken, um ein neues Geheimnis zu generieren.
        - Das Geheimnis ist an den Site-Administrator von Tableau gebunden, der die SCIM-Konfiguration erstellt hat. Wenn sich die Site-Rolle dieses Benutzers ändert oder der Benutzer kein Mitglied der Site mehr ist, wird das Geheimnis ungültig. In diesem Fall kann ein anderer Site-Administrator ein neues Geheimnis für die vorhandene SCIM-Konfiguration generieren und es den SCIM-Einstellungen des IdP hinzufügen oder eine neue SCIM-Konfiguration erstellen, um sicherzustellen, dass die Basis-URL und das Geheimnis den SCIM-Einstellungen des IdP hinzugefügt werden.

## Andere Artikel in diesem Abschnitt