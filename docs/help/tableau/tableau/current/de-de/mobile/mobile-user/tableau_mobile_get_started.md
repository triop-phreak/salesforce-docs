---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3a48695244bf8677e659e9db7a12e6a3d5d779d466f25c63a7252ac247d5bc5
title: Erste Schritte mit Tableau Mobile
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/mobile/mobile-user/tableau_mobile_get_started.md
canonical_url: https://help.tableau.com/current/mobile/mobile-user/de-de/tableau_mobile_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7f2ae0b74a18e8c32a4c1b4c35c032cfbc00279731dbafe5d14990d9ca5dfa51
description: "Tipp: Möchten Sie Tableau Mobile für Ihre Organisation bereitstellen?Sehen Sie sich das Tableau Mobile-Bereitstellungshandbuch an"
---
[Zum Hauptinhalt springen](#main-content)

# Erste Schritte mit Tableau Mobile

> [!TIP]
> 
> **Tipp:** Möchten Sie Tableau Mobile für Ihre Organisation bereitstellen?Sehen Sie sich das [Tableau Mobile-Bereitstellungshandbuch](https://help.tableau.com/current/mobile/mobile-admin/de-de/admin_mobile_intro.htm) an.

## Versionshinweise

### Hinzugefügt im Oktober 2026

#### Steuern von Tableau Mobile mit Ihrer Stimme

Sie können jetzt Sprachbefehle verwenden, um in Tableau-Inhalten zu navigieren und Mitteilungen sowie Benachrichtigungen zu überprüfen.Diese Befehle sind derzeit nur für iOS verfügbar.Um diese Befehle zu verwenden, aktivieren Sie zuerst VoiceOver für iOS.Die vollständige Liste der Sprachbefehle finden Sie unter [Navigieren mithilfe von Sprachbefehlen (nur iOS)](https://help.tableau.com/current/mobile/mobile-user/de-de/tableau_mobile_explore.htm#voice).

**Warnung:** Nach einer Aktualisierung auf iOS 27 können Sie sich möglicherweise nicht mehr bei Tableau Server oder Tableau Cloud anmelden.Weitere Informationen finden Sie unter [Tableau Mobile sign-in may fail on iOS 27](https://help.salesforce.com/s/articleView?id=005460854&type=1) (Tableau Mobile-Anmeldung schlägt möglicherweise unter iOS 27 fehl).

### Hinzugefügt im August 2026

#### Verstehen von Metrikdiagrammen mithilfe von Screenreader-Zusammenfassungen

Mit der Einstellung für KI-Zusammenfassungen für Bildschirmleser nutzt Tableau Mobile die KI-Funktionen auf Ihrem Gerät, um eine Beschreibung der Sparkline-Diagramme für Tableau Pulse-Metriken zu generieren.Die Beschreibung enthält wichtige Details zu den visuellen Elementen des Diagramms, sodass Sie Ihre Daten bei der Verwendung von VoiceOver auf iOS oder TalkBack auf Android verstehen können.Keine Ihrer Daten werden an den KI-Anbieter gesendet.Diese Beschreibungen werden verschlüsselt und sicher auf Ihrem Gerät gespeichert.Weitere Informationen zum Anpassen der Einstellungen für Tableau Mobile finden Sie unter [Ändern von Einstellungen oder Wechseln zwischen Sites](#Change).

#### Vorbereiten auf die Einstellung der Tableau Mobile für Workspace ONE-App

Die Tableau Mobile für Workspace ONE-App für mobile Anwendungsmanagementsysteme wird eingestellt.Wenn Sie die Tableau Mobile für Workspace ONE-App verwenden, wenden Sie sich an Ihren Administrator, um Hilfe beim Umstieg auf eine andere App zu erhalten.Weitere Informationen zur Einstellung der App finden Sie unter [Bereitstellen der App mit mobiler Anwendungsverwaltung](https://help.tableau.com/current/mobile/mobile-admin/de-de/admin_mobile_intro.htm#deploy-the-app-with-mobile-application-management).

### Hinzugefügt im Juli 2026

#### Anzeigen der Metriken im dunklen Modus

Die Registerkarte „Tableau Pulse“ verwendet jetzt das Design, das Sie für Tableau Mobile festgelegt haben.Sie können Ihr Design in den Tableau Mobile-Einstellungen ändern.

1. Wählen Sie das Menüsymbol (☰) in der oberen linken Bildschirmecke aus.
2. Wählen Sie Einstellungen aus.
3. Wählen Sie unter „Design“ die Option Dunkler Modus aus.

![Pulse-Registerkarte mit Metriken im dunklen Modus](/tableau/current/de-de/mobile/mobile-user/de-de/Img/pulse_dark_mode_mobile.png)

#### Untersuchen von Datendetails

Sie können jetzt in Tableau Mobile auf Datendetails zugreifen.Datendetails enthalten Informationen zur Datenquelle und den Feldern, die von einer Ansicht verwendet werden, sowie Nutzungsinformationen für diese Ansicht.Um auf Datendetails zuzugreifen, wählen Sie in einer Ansicht die Schaltfläche „Aktionen“ (⋯) und dann View Data Details (Datendetails anzeigen) aus.

Datendetails sind Teil von Tableau Catalog.Damit Sie Datendetails anzeigen können, muss Ihre Tableau-Lizenz Datenmanagement beinhalten und Ihr Administrator muss Tableau Catalog für Ihre Site aktiviert haben.Weitere Informationen finden Sie unter [Über Tableau Catalog](https://help.tableau.com/current/online/de-de/dm_catalog_overview.htm).

![Menüoption für Datendetails auf einem Dashboard](/tableau/current/de-de/mobile/mobile-user/de-de/Img/mobile_data_details1.png)![Datendetails, die Ansichten des Blattes anzeigen](/tableau/current/de-de/mobile/mobile-user/de-de/Img/mobile_data_details2.png)

#### Synchronisieren Ihrer Metriken, wenn Ihr Gerät gesperrt ist (nur iOS)

Aktivieren Sie die neue Tableau Mobile-Einstellung für Systemzugriff, damit das Pulse-Metrik-Widget mit Ihren Daten synchronisiert werden kann, auch wenn Ihr Gerät gesperrt ist.Wenn Sie diese Einstellung nicht aktivieren, kann das Widget nur synchronisiert werden, wenn Ihr Gerät entsperrt ist.Weitere Informationen zum Widget finden Sie unter [Konfigurieren des Tableau-Widgets zum Anzeigen von Metriken auf Ihrem Startbildschirm](https://help.tableau.com/current/mobile/mobile-user/de-de/tableau_mobile_interact.htm#widget).

Administratoren können diese Einstellung mit der AppConfig-Einstellung `DisableSystemAccessWhenLocked` erzwingen.Weitere Informationen finden Sie unter [Anpassen von Tableau Mobile mit AppConfig](https://help.tableau.com/current/mobile/mobile-admin/de-de/admin_mobile_ace.htm).

Diese Einstellung gilt für iOS-Geräte.Android-Geräte können mit Ihren Daten synchronisiert werden, auch wenn sie gesperrt sind. Dazu ist keine zusätzliche Konfiguration nötig.

1. Wählen Sie das Menüsymbol (☰) in der oberen linken Bildschirmecke aus.
2. Wählen Sie Widget-Optionen aus.
3. Wählen Sie das Einstellungssymbol in der oberen rechten Bildschirmecke aus.
4. Aktivieren Sie den Umschalter Systemzugriff.

![Systemzugriff-Einstellung auf dem Widget-Einstellungs-Bildschirm](/tableau/current/de-de/mobile/mobile-user/de-de/Img/mobile_system_access.png)

### Hinzugefügt im Mai 2026

#### Wischen zwischen Blättern in einer Arbeitsmappe

In einer Arbeitsmappe mit mehreren Blättern können Sie nun durch Wischen mit drei Fingern zwischen den Blättern wechseln.Wenn Sie zu einem bestimmten Blatt wechseln möchten, können Sie weiterhin das Ansichtensymbol in der Kopfzeile verwenden, um dieses Blatt auszuwählen.

![Wischen zwischen Blättern in der Superstore-Arbeitsmappe](/tableau/current/de-de/mobile/mobile-user/de-de/Img/mobile_switch_sheets.gif)

### Hinzugefügt im April 2026

#### Überwachen von Pulse-Metriken auf Ihrem Startbildschirm

Um Ihre bevorzugten Pulse-Metriken genauer im Auge zu behalten, fügen Sie das Tableau-Widget Ihrem Startbildschirm hinzu.Damit das Widget Pulse-Metriken anzeigt, müssen Sie Metriken als Favoriten hinzufügen und die App-Einstellungen so anpassen, dass das Widget auf Ihre Daten zugreifen kann.Informationen über das Konfigurieren von Einstellungen und Auswählen von Metriken für das Widget finden Sie unter [Konfigurieren des Tableau-Widgets zum Anzeigen von Metriken auf Ihrem Startbildschirm](https://help.tableau.com/current/mobile/mobile-user/de-de/tableau_mobile_interact.htm#widget).

![Widget mit Metriken für Gesprächszeit und Wartezeit](/tableau/current/de-de/mobile/mobile-user/de-de/Img/pulse_mobile_widget.png)

### Hinzugefügt im Januar 2026

#### Ausschalten von Warnmeldungen für eine Metrik

Sie erhalten eine Warnmeldung, wenn eine Metrik, der Sie folgen, einen ungünstigen Schwellenwert überschreitet oder einen neuen ungünstigen Trend aufweist.Wenn Sie für eine bestimmte Metrik keine Warnmeldungen erhalten möchten, deaktivieren Sie die Warnmeldungen für diese Metrik.Um Warnungen zu deaktivieren, wählen Sie für diese Metrik das Aktionsmenü (⋯) und dann Warnmeldungen deaktivieren aus.Oder wischen Sie bei einer Warnmeldung nach links und wählen Sie dann Ausschalten aus.

![Wischen Sie nach links, um die Benachrichtigung zu deaktivieren](/tableau/current/de-de/mobile/mobile-user/de-de/Img/pulse_mobile_turn_off_alert.png)

Um eine Liste der Metriken anzuzeigen, für die Sie Warnungen deaktiviert haben, wählen Sie das Warnsymbol in der oberen rechten Ecke des Pulse-Startbildschirms und dann die Registerkarte Benachrichtigungen deaktiviert.Wenn Sie entscheiden, dass Sie wieder Benachrichtigungen erhalten möchten, wischen Sie bei einer Metrik nach links und wählen Sie dann Einschalten aus.

### Hinzugefügt im November 2025

#### Erhalten Sie Push-Benachrichtigungen bei wichtigen Änderungen an Ihren Metriken

Tableau Mobile sendet Ihnen jetzt Warnungen als Push-Benachrichtigungen, wenn es ungünstige Änderungen an den von Ihnen verfolgten Metriken feststellt.Zu diesen Warnungen gehört es, wenn eine Metrik einen ungünstigen Schwellenwert überschreitet und wenn ein neuer ungünstiger Trend erkannt wird.Tippen Sie auf eine Benachrichtigung, um mehr über diese Änderungen an Ihren Daten zu erfahren.

![Mobile Benachrichtigung bei ungünstigem Trend](/tableau/current/de-de/mobile/mobile-user/de-de/Img/pulse_mobile_push_notification.png)

Um Push-Benachrichtigungen zu erhalten, müssen Sie Benachrichtigungen für die Tableau-App auf Ihrem Gerät aktivieren.Sie erhalten diese Benachrichtigungen auch dann, wenn die Tableau Mobile-App geschlossen ist, solange Sie Benachrichtigungen aktiviert haben.Wenn Sie ein Android-Gerät besitzen, sind diese Benachrichtigungen bei der Installation der Tableau-App standardmäßig deaktiviert.

##### Benachrichtigungen auf Android aktivieren

1. Navigieren Sie auf Ihrem Android-Gerät zu Einstellungen > Benachrichtigungen > App-Benachrichtigungen.
2. Wählen Sie im Menü die Option Alle Apps aus.
3. Wählen Sie Tableau aus.
4. Wählen Sie unter „Benachrichtigungskategorien“ die Option Nicht verwendete Kategorien anzeigen aus.
5. Wählen Sie Andereaus.
6. Stellen Sie sicher, dass der Tableau Pulse-Schalter aktiviert ist.

##### Benachrichtigungen auf iOS aktivieren

1. Navigieren Sie auf Ihrem iOS-Gerät zu Einstellungen > Benachrichtigungen.
2. Wählen Sie Tableau aus.
3. Stellen Sie sicher, dass der Umschalter Benachrichtigungen zulassen aktiviert ist.

### Hinzugefügt im August 2025

#### Erkunden der Tableau Pulse-Empfehlungen

Sehen Sie sich den Abschnitt „Empfehlungen für Sie“ auf der Registerkarte „Pulse“ an, um Trendmetriken zu erkunden.Wenn Sie die Kopfzeile „Empfehlungen“ auswählen, gelangen Sie auf eine Seite mit weiteren Empfehlungen.Auf Sites mit einer Tableau+-Lizenz werden Ihnen außerdem empfohlene Fragen angezeigt, die mit der erweiterten Frage-und-Antwort-Funktion gestellt werden können.Informationen über die Sichtbarkeit dieser Empfehlungen finden Sie unter [Ein- und Ausblenden von Tableau Pulse-Empfehlungen](https://help.tableau.com/current/mobile/mobile-user/de-de/tableau_mobile_interact.htm#pulse-recommendations).

![Tableau Pulse-Metrikempfehlungen](/tableau/current/de-de/mobile/mobile-user/de-de/Img/pulse_mobile_recommendations.png)

#### Einfacher Zugriff auf Visualisierungen, die mit Snowflake verbunden sind

Bei Visualisierungen, bei denen Sie aufgefordert werden, eine Verbindung zu einer Snowflake-Datenquelle herzustellen, übernimmt Tableau Mobile jetzt die Authentifizierung in der App – Sie brauchen keinen Browser mehr zu öffnen, um sich zu authentifizieren.Informationen über das Einrichten einer Snowflake-Verbindung finden Sie unter [Konfigurieren von OAuth für Snowflake-Verbindungen](https://help.tableau.com/current/pro/desktop/de-de/snowflake_oauth.htm).

### Hinzugefügt im Mai 2025

#### Hinzufügen und Entfernen von Metrik-Followern

Sie können jetzt Follower für Metriken auf der Registerkarte „Pulse“ in Tableau Mobile verwalten.Bisher konnten Sie Metriken selbst folgen oder nicht mehr folgen, aber Sie konnten keine anderen Personen als Follower hinzufügen.

Wenn Sie die Filter einer vorhandenen Tableau Pulse-Metrik ändern, erstellen Sie eine neue Metrik mit diesem Filtersatz, sofern noch keiner vorhanden ist.Dabei werden die Follower der vorherigen Metrik nicht auf die neue Metrik übertragen.Fügen Sie Follower hinzu, damit andere die neue Metrik verfolgen können.Weitere Informationen finden Sie unter [Verwalten von Followern](https://help.tableau.com/current/mobile/mobile-user/de-de/tableau_mobile_interact.htm#followers).

### Hinzugefügt im April 2025

#### Ausblenden von Metriken in der Erkenntniszusammenfassung

In Tableau Pulse wird auf der Registerkarte oben eine Erkenntniszusammenfassung angezeigt, in der die wichtigsten Erkenntnisse aus den von Ihnen verfolgten Metriken zu sehen sind.Wenn Sie vermeiden möchten, dass Tableau Pulse bestimmte Metriken in diese Zusammenfassung einbezieht, können Sie diese Metriken ausblenden.Die ausgeblendeten Metriken werden weiterhin im Abschnitt „Metrik, der Sie folgen“ und in Zusammenfassungen angezeigt, und Sie können sie jederzeit wieder einblenden.

Um eine Metrik auszublenden, tippen Sie auf der Registerkarte „Tableau Pulse“ auf das Aktionsmenü (...) der entsprechenden Metrik und wählen Sie dann In Erkenntniszusammenfassung stummschalten aus.Wenn die Erkenntniszusammenfassung das nächste Mal aktualisiert wird, ist die Metrik ausgeblendet.Diese Änderung wird auf die Erkenntniszusammenfassungen in Ihren E-Mails und in Slack sowie auf jene angewendet, die in Tableau Mobile und Tableau Cloud angezeigt werden.Weitere Informationen finden Sie unter [Anpassen Ihrer Startseite und der Zusammenfassungen](https://help.tableau.com/current/online/de-de/pulse_explore_metrics.htm#Grouping).

![Option zum Ausblenden einer Metrik](/tableau/current/de-de/mobile/mobile-user/de-de/Img/pulse_mobile_muting.png)

#### Anpassen von Filtern für Metriken

Sie können jetzt in Tableau Pulse-Metriken nach einer Dimension filtern.Bisher konnten Sie diese Filter in Tableau Mobile zwar anzeigen, aber nicht anpassen.Weitere Informationen finden Sie unter [Anpassen von Filtern für Metriken](https://help.tableau.com/current/mobile/mobile-user/de-de/tableau_mobile_interact.htm#time-filter).

![Anpassen von Metrikfiltern](/tableau/current/de-de/mobile/mobile-user/de-de/Img/pulse_mobile_filters.png)

### Hinzugefügt im März 2025

#### Erhalten von Benachrichtigungen zu neuen ungünstigen Trends

Wenn Tableau Pulse einen neuen ungünstigen Trend in den Daten für eine von Ihnen verfolgte Metrik erkennt, erhalten Sie eine Benachrichtigung auf Ihrem Mobilgerät.Weitere Informationen finden Sie unter [Erhalten von Benachrichtigungen zu Tableau Pulse-Erkenntnissen](https://help.tableau.com/current/online/de-de/pulse_alerts.htm).

![Neue Benachrichtigung über ungünstige Trends in Tableau Pulse](/tableau/current/de-de/mobile/mobile-user/de-de/Img/pulse_mobile_alert.png)

#### Gewinnen Sie mehr Erkenntnisse mit der erweiterten F&A-Funktion (Tableau+, nur in englischer Sprache)

Mit der erweiterten F&A-Funktion (Erkunden) können Sie leichter Erkenntnisse aus Gruppen geschäftskritischer Metriken gewinnen und dann auf der Seite „Erkunden“ näher analysieren.Da diese Funktion auf KI in Tableau basiert, können Sie Fragen in Ihren eigenen Worten stellen, um Antworten zu Ihren Daten zu erhalten.

Wenn Metriken in Tableau Pulse nach Datenquelle, Definition oder Zeitbereich gruppiert sind, verwendet die Funktion „Erkunden“ statistische Algorithmen, um die gruppierten Metriken zu untersuchen und Erkenntnisse bereitzustellen, die relevant, interessant und untersuchenswert sind.

Die erweiterte F&A-Funktion ist als Premiumfunktion in Tableau+ verfügbar.Um in Tableau Mobile auf die erweiterte F&A-Funktion zuzugreifen, wählen Sie auf einer Gruppe von Metriken die Option Mehr erkunden aus.Weitere Informationen finden Sie unter [Stellen Sie Fragen und gewinnen Sie Erkenntnisse in Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_ask_discover_qa.htm).

![Erweiterte Fragen und Antworten in Tableau Pulse](/tableau/current/de-de/mobile/mobile-user/de-de/Img/pulse_mobile_discover.png)

### Hinzugefügt im Dezember 2024

#### Weitere Tableau Pulse-Messwerte finden Sie auf Ihrem Telefon

Ein überarbeitetes Layout der Registerkarte „Pulse“ zeigt mehr Messwerte auf dem Bildschirm an, sodass Sie sich schnell einen Überblick über Ihre Daten verschaffen können.Dieses kompakte Layout ist für Telefone verfügbar.

![Registerkarte „Tableau Mobile Pulse“ mit fünf Messwerten](/tableau/current/de-de/mobile/mobile-user/de-de/Img/pulse_mobile_home_revamp_multi_metrics.png)

### Hinzugefügt im Oktober 2024

#### Wechseln zwischen Tableau Cloud-Sites

Der Site-Switcher ist jetzt für Benutzer verfügbar, die Mitglieder mehrerer Tableau Cloud-Sites sind.Weitere Informationen zum Wechseln zwischen Sites finden Sie unter [Ändern von Einstellungen oder Wechseln zwischen Sites](#Change).Weitere Informationen zum Wechseln zwischen den von Ihnen verwalteten Websites finden Sie unter [Erleichtern Sie Benutzern den Site-Wechsel in Tableau Cloud](https://help.tableau.com/current/mobile/mobile-admin/de-de/admin_mobile_sso.htm#switch).

### Hinzugefügt im September 2024

#### Anpassen der Registerkarte „Pulse“ (nur Tableau+)

Sie können jetzt die Registerkarte „Pulse“ anpassen und Messwerte sortieren und gruppieren, sodass Sie die für Sie wichtigsten einfach wiederfinden.Weitere Informationen dazu finden Sie unter [Anpassen der Registerkarte „Pulse“](https://help.tableau.com/current/mobile/mobile-user/de-de/tableau_mobile_interact.htm#sort).

### Hinzugefügt im Juli 2024

#### Pulse als Startseite festlegen

Sie können jetzt die Registerkarten „Pulse“, „Untesuchen“ oder „Startseite“ als Ihre Startseite in Tableau Mobile festlegen.Weitere Informationen finden Sie unter [Festlegen Ihrer Startseite](https://help.tableau.com/current/mobile/mobile-user/de-de/tableau_mobile_explore.htm#start).

#### Ändern des Zeitfilters für Metriken

Beim Anzeigen einer von Ihnen verfolgten Metrik können Sie jetzt den Zeitfilter anpassen, um Daten aus verschiedenen Zeiträumen anzuzeigen.Weitere Informationen finden Sie unter [Anpassen von Filtern für Metriken](https://help.tableau.com/current/mobile/mobile-user/de-de/tableau_mobile_interact.htm#time-filter).

### Hinzugefügt im Juni 2024

#### Tableau Pulse-Erinnerung

Haben Sie schon einmal vergessen, Ihre Daten zu überprüfen?Tableau Mobile sendet jetzt eine Erinnerung, wenn Sie Tableau Pulse in der letzten Zeit nicht geöffnet haben. So verpassen Sie niemals mehr Erkenntnisse.Sie können diese Erinnerung ein- oder ausschalten, indem Sie die Benachrichtigungseinstellungen Ihres Gerätes für Tableau Mobile entsprechend ändern.

Hinzugefügt im März 2024

#### Verfolgen Sie Ihre Daten und gewinnen Sie Erkenntnisse mit Tableau Pulse

Tableau Pulse ist jetzt für alle Tableau Cloud-Sites verfügbar.In Tableau Mobile werden Ihnen die Tableau Pulse-Metriken angezeigt, denen Sie folgen, sodass Sie auch unterwegs Zugriff auf personalisierte Erkenntnisse haben.Weitere Informationen finden Sie unter [Immer auf dem Laufenden mit Tableau Pulse Metriken](https://help.tableau.com/current/mobile/mobile-user/de-de/tableau_mobile_interact.htm#pulse).Beachten Sie, dass Ihr Administrator Tableau Pulse für Ihre Site aktivieren muss, damit Sie in Tableau Mobile auf Tableau Pulse zugreifen zu können.

Hinzugefügt im Januar 2024

#### Probieren Sie die Betaversion von Tableau Pulse aus

Tableau Pulse ist jetzt als Betaversion für Tableau Mobile verfügbar.Mit Tableau Pulse können Sie die von Ihnen verfolgten Metriken verfolgen, Erkenntnisse gewinnen und Antworten auf Fragen zu Ihren Daten erhalten.Weitere Informationen finden Sie unter [Immer auf dem Laufenden mit Tableau Pulse Metriken](https://help.tableau.com/current/mobile/mobile-user/de-de/tableau_mobile_interact.htm#pulse).

Hinzugefügt im März 2023

#### Ändern Ihres Designs in den dunklen Modus

Wir haben Tableau Mobile ein neues Design für den dunklen Modus hinzugefügt.Um den dunklen Modus zu aktivieren, wählen Sie Einstellungen > Design aus.Wählen Sie aus dem Systemstandard, der Ihre Präferenz für den dunklen Modus berücksichtigen wird, wenn auf Systemebene, heller Modus und dunkler Modus festgelegt.

![Designeinstellungen](/tableau/current/de-de/mobile/mobile-user/de-de/Img/mobile_dark_mode.png)

#### Interagieren mit zugrunde liegenden Daten

Wenn Sie die zugrunde liegenden Daten für eine Visualisierung in Tableau Mobile anzeigen, erhalten Sie jetzt eine interaktive Tabelle angezeigt, die Sie nach "Feld" filtern können.Um die zugrunde liegenden Daten anzuzeigen, wählen Sie aus dem Menü „Aktionen“ (…) in einer Ansicht Herunterladen > Daten aus.

Die Optionen zum Anzeigen von Daten in Tableau Mobile sind die gleichen wie in Tableau Cloud oder Tableau Server, jedoch für den Bildschirm von Mobilgeräten optimiert.Sie müssen mit Tableau Cloud oder Tableau Server 2023.1 (oder höher) verbunden sein, um das neue Design von "Daten anzeigen" zu sehen.Informationen zu den von "Daten anzeigen" angezeigten Daten und wie die Ansicht angepasst werden kann finden Sie unter [Anzeigen von zugrunde liegenden Daten](https://help.tableau.com/current/pro/desktop/de-de/inspectdata_viewdata.htm).

Hinzugefügt im Oktober 2022

#### Eine schnellere Möglichkeit, Links zu öffnen

Wenn Sie einen Link öffnen zu einer Ansicht oder Metrik öffnen, erhalten Sie jetzt automatisch die Möglichkeit, sich bei der entsprechenden Site anzumelden, bevor Sie zu dem Inhalt weitergeleitet werden.Bisher wurde Ihnen, wenn Sie nicht angemeldet waren, eine Fehlermeldung angezeigt, und Sie mussten sich manuell bei der Site anmelden.Weitere Informationen dazu finden Sie unter [Öffnen von externen Links zu Ansichten und Metriken](https://help.tableau.com/current/mobile/mobile-user/de-de/tableau_mobile_interact.htm#deep-links).

## Über Tableau Mobile

Tableau Mobile ist die Begleit-App für Tableau Cloud und Tableau Server, die Ihnen den Zugriff auf Ihre Tableau-Site ermöglicht, während Sie unterwegs sind.Tableau Mobile ist für Android und iOS verfügbar und ermöglicht Ihnen die Interaktion mit den Inhalten auf Ihrer Site und die Erkennung von Dateneinblicken, auch wenn Sie offline sind.

![Mobile-Startbildschirm](/tableau/current/de-de/mobile/mobile-user/de-de/Img/mobile_home.png)

Tableau Mobile dient dazu, Visualisierungen anzuzeigen – aber nicht, sie zu erstellen.Um eine Visualisierung zu erstellen, verwenden Sie Tableau Cloud oder Tableau Server in einem Webbrowser.

### Holen Sie sich Tableau Mobile

[![Download per Google Play](https://help.tableau.com/tableau/current/de-de/mobile/mobile-user/de-de/Img/mobile_google_play.png)](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp)[![Download per App Store](https://help.tableau.com/tableau/current/de-de/mobile/mobile-user/de-de/Img/mobile_app_store.png)](https://apps.apple.com/de/app/tableau-mobile/id434633927)

Überprüfen Sie die [technischen Spezifikationen für Tableau Mobile](https://www.tableau.com/de-de/products/techspecs#mobile), um die Anforderungen des Betriebssystems und der Tableau-Version anzuzeigen.

## Anmelden

Um Tableau Mobile verwenden zu können, müssen Sie sich entweder auf Tableau Server oder Tableau Cloud bei einem Konto anmelden.Wenn Sie kein Konto haben, können Sie sich für eine [Testversion von Tableau Cloud anmelden](https://www.tableau.com/de-de/products/cloud-bi).

Stellen Sie vor der Anmeldung sicher, dass Sie bei Bedarf mit Ihrem Unternehmens-VPN verbunden sind.Wenn beim Anmelden Probleme wiederholt auftreten, wenden Sie sich an Ihren Tableau-Administrator.Die Vorgehensweise bei der Authentifizierung, kann je nach Tableau-Umgebung variieren.

### Tableau Server im Vergleich zu Tableau Cloud

Besuchen Sie Ihre Tableau-Website über einen Webbrowser.Um zu bestimmen, ob Sie Tableau Server oder Tableau Cloud verwenden, vergleichen Sie die URL in der Adressleiste mit folgenden Beispielen.

- Eine Site auf Tableau Server: `https://my-server/#/site/my-site/home`
- Eine Site auf Tableau Cloud: `https://10az.online.tableau.com/#/site/my-site/home`

Sie können sich nicht mit der Tableau Mobile-App bei Tableau Public (https://public.tableau.com) anmelden.Sie können die [Tableau Public-Website](https://public.tableau.com) jedoch über einen mobilen Browser besuchen.

### Anmelden bei Tableau Server

1. Wählen Sie in Tableau Mobile Erste Schritte aus, wenn der Anmeldebildschirm nicht angezeigt wird.
2. Geben Sie im Feld Server-URL die Adresse Ihres Tableau Server ein.Beginnen Sie mit `https://` oder `http://` und schließen Sie vor dem `/#`\-Symbol ab.Zum Beispiel: `https://my-server`.
    
    **Hinweis:** Wenn Sie `https://` bzw. `http://` nicht in Ihre URL aufnehmen, versucht Tableau Mobile nur sichere (HTTPS-)Verbindungen herzustellen.
    
    HTTP wird nicht verwendet, wenn Sie `http://` auslassen, da es an Serverüberprüfung und der Möglichkeit fehlt, die Kommunikation vertraulich zu behandeln.Wenn Ihr Server HTTP verwendet, müssen Sie `http://` am Anfang der URL eingeben, um eine Verbindung mit diesem Server herzustellen.
    
    Möglicherweise wird auch eine Liste der benutzerdefinierten Server angezeigt, die von Ihrem Administrator hinzugefügt wurden.Wählen Sie einen dieser Server aus, um sich anzumelden.
3. Wählen Sie Verbindung mit Server herstellen aus.
    
    Sie gelangen zum Anmeldebildschirm Ihres Servers.Wenn Sie sich nicht anmelden können, wenden Sie sich an Ihren Tableau-Administrator, um Unterstützung zu erhalten.

### Anmelden bei Tableau Cloud

1. Wählen Sie in Tableau Mobile Erste Schritte aus, wenn der Anmeldebildschirm nicht angezeigt wird.
2. Wählen Sie Verbinden mit Tableau Cloud aus.
3. Sie gelangen zum Anmeldebildschirm von Tableau Cloud.Wenn Sie sich nicht anmelden können, wenden Sie sich an Ihren Tableau-Administrator, um Unterstützung zu erhalten.

## Ändern von Einstellungen oder Wechseln zwischen Sites

1. Wählen Sie das Menüsymbol in der oberen linken Ecke des Bildschirms aus.
2. Wählen Sie Einstellungen aus, um die App-Standardeinstellungen zu ändern.
    
    ![Öffnen der Tableau Mobile-Einstellungen](/tableau/current/de-de/mobile/mobile-user/de-de/Img/tableau_mobile_settings.gif)
3. Wählen Sie Site wechseln und dann die Site aus, zu der Sie wechseln möchten.Wenn die Site, zu der Sie wechseln möchten, nicht aufgeführt ist, wählen Sie Abmelden aus und melden Sie sich dann bei der neuen Site an.
    
    ![Menüoption zum Wechseln von Sites](/tableau/current/de-de/mobile/mobile-user/de-de/Img/tableau_mobile_site_switch.png)