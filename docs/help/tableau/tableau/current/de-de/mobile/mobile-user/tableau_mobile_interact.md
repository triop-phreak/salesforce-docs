---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e357c51ca3ec8930b26250480da966bfcb2266e2536531c8f4478932fe8f51d
title: Interaktion mit Daten in Tableau Mobile
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/mobile/mobile-user/tableau_mobile_interact.md
canonical_url: https://help.tableau.com/current/mobile/mobile-user/de-de/tableau_mobile_interact.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 33792464809fa085c071a7a3fb7b801f6d8895e2d4b8d92110b6eb5c8c777614
description: Sie können mithilfe von Tableau Mobile mit Ansichten und Metriken interagieren, die in Tableau Server und Tableau Cloud veröffentlicht werden
---
[Zum Hauptinhalt springen](#main-content)

# Interaktion mit Daten in Tableau Mobile

Sie können mithilfe von Tableau Mobile mit Ansichten und Metriken interagieren, die in Tableau Server und Tableau Cloud veröffentlicht werden.

## Immer auf dem Laufenden mit Tableau Pulse Metriken

**Hinweis:** Tableau Pulse ist ausschließlich für Tableau Cloud verfügbar. Wenn Ihnen Tableau Pulse nicht angezeigt wird, bitten Sie Ihren Administrator, es für Ihre Site zu aktivieren. Weitere Informationen zu Tableau Pulse finden Sie in [Über Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_intro.htm).

Sie können jederzeit auf die von Ihnen verfolgten Tableau Mobile-Metriken zugreifen und Erkenntnisse über Ihre Daten gewinnen. Tableau Pulse ist für Tableau Cloud verfügbar. Es bietet eine Metrikebene, auf der Mitglieder Ihrer Organisation die zu verfolgenden Schlüsselzahlen definieren, sowie eine Erkenntnis-Plattform, die Sie über Trends, Ausreißer und andere Änderungen an diesen Metriken informiert. Weitere Informationen zur Verwendung von Tableau Pulse in Tableau Cloud finden Sie unter [Metriken mit Tableau Pulse erforschen](https://help.tableau.com/current/online/de-de/pulse_explore_metrics.htm) und [Metriken mit Tableau Pulse erstellen](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm).

Um Tableau Pulse zu öffnen, wählen Sie im Navigationsmenü die Option Pulse aus. Wenn Sie Tableau Pulse öffnen, wird eine Zusammenfassung der wichtigsten Erkenntnisse für Ihre Metriken sowie ein Feed aller Metriken, denen Sie folgen, angezeigt. Die auf diesem Bildschirm angezeigten Erkenntnisse und Metriken werden offline gespeichert, sodass Sie die neuesten Werte für Ihre Metriken auch dann einsehen können, wenn Sie keine Verbindung haben. Wenn Sie keine Offline-Vorschau sehen, hat Ihr Administrator die Vorschaufunktion möglicherweise deaktiviert.

![Tableau Pulse-Startbildschirm](/tableau/current/de-de/mobile/mobile-user/de-de/Img/pulse_mobile_home_revamp_insight_summary.png)

Wenn Sie keinen Metriken folgen, werden keine angezeigt. Um Metriken zu finden, denen Sie folgen können, melden Sie sich mit einem Webbrowser bei Tableau Cloud an und gehen Sie zu Tableau Pulse. Dort können Sie alle Metriken auf Ihrer Site durchsuchen. Weitere Informationen finden Sie unter [Erste Schritte mit Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_explore_metrics.htm#get-started-with-tableau-pulse). Jeder Benutzer mit der Site-spezifischen Rolle "Creator", "Site Administrator Explorer" oder "Explorer (kann veröffentlichen)" kann Metrikdefinitionen in Tableau Cloud erstellen. Weitere Informationen finden Sie unter [Erstellen einer Metrikdefinition](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#create-a-metric-definition).

### Erkunden von Erkenntnissen

Tippen Sie auf eine Metrik, um den Bildschirm zur Erkundung von Erkenntnissen zu öffnen. Alle Metriken, die Sie in einer Slack- oder E-Mail-Zusammenfassung auswählen, werden automatisch auch auf dem Bildschirm zur Erkundung von Erkenntnissen in Tableau Mobile geöffnet. Auf dem Bildschirm zur Erkundung von Erkenntnissen können Sie zwischen zwei Registerkarten wechseln. Unter "Overview" (Übersicht) wird der Wert der Metrik im aktuellen Zeitraum anzeigt, und in "Breakdown" (Aufschlüsselung) wird dargestellt, wie verschiedene Dimensionen zum Wert beitragen.

![Bildschirm zur Erkundung von Metrik-Erkenntnissen](/tableau/current/de-de/mobile/mobile-user/de-de/Img/pulse_mobile_metric.png)

Wählen Sie unterhalb des Übersichts- und Aufschlüsselungsabschnitts aus den vorgeschlagenen Fragen aus, um mehr über die Faktoren zu erfahren, die zu Änderungen in Ihren Daten führen. Sollte es ungewöhnliche Änderungen an Ihren Daten geben, stellt Tableau Pulse diese auch hier dar.

![Fragen und Antworten zu Erkenntnissen](/tableau/current/de-de/mobile/mobile-user/de-de/Img/pulse_mobile_qa.png)

### Anpassen von Filtern für Metriken

1. Öffnen Sie die Metrik, die Sie filtern möchten.
2. Wählen Sie das Bearbeitungssymbol neben den aktuellen Filtern aus.
3. Passen Sie den Zeitraum an und wählen Sie die entsprechenden Felder aus, um nach den aufgelisteten Dimensionen zu filtern.  
    ![Optionen für Metrikfilter](/tableau/current/de-de/mobile/mobile-user/de-de/Img/pulse_mobile_filters.png)
4. Wählen Sie Filter anwenden aus.

Jede Metrik in Tableau Pulse stellt eine eindeutige Kombination aus Zeitbereich und Filter dar. Wenn Sie eine Metrik filtern, erstellt Tableau Pulse eine neue Metrik mit diesen Filtern, sofern noch keine Metrik vorhanden ist. Follower der vorherigen Metrik werden nicht auf die neue Metrik übertragen. Um die neue Metrik in Ihren E-Mail- und Slack-Zusammenfassungen sowie auf Ihrer Tableau Pulse-Registerkarte zu verfolgen, folgen Sie ihr.

### Verwalten von Followern

Die Follower einer Metrik sehen diese Metrik auf ihrer Tableau Pulse-Startseite sowie in Slack und E-Mail-Zusammenfassungen.

#### Hinzufügen von Followern

1. Wählen Sie für die Metrik, die Sie verwalten möchten, das Menü „Aktionen“ (...) aus.
2. Wählen Sie Follower verwalten aus.
3. Geben Sie den Benutzer- oder Gruppennamen ein, den Sie hinzufügen möchten, und wählen Sie dann Hinzufügenaus.

Wenn Benutzer von Ihnen als Teil einer Gruppe zu einer Metrik hinzugefügt werden, können sie sich selbst nicht einzeln entfernen. Wenn Sie also möchten, dass Benutzer die Kontrolle über die von ihnen verfolgten Metriken haben, fügen Sie sie als Einzelpersonen hinzu.

#### Follower entfernen

1. Wählen Sie für die Metrik, die Sie verwalten möchten, das Menü „Aktionen“ (...) aus.
2. Wählen Sie Follower verwalten aus.
3. Wischen Sie auf dem Namen, den Sie entfernen möchten, nach links, und wählen Sie dann Entfernen aus.

### Freigeben von Metriken

Um einen Link zu einer Metrik freizugeben, tippen Sie oben auf dem Bildschirm auf das Teilen-Symbol. Mit dieser Schaltfläche werden die Freigabeoptionen für Ihr Mobilgerät geöffnet. Tableau Pulse unterstützt derzeit nicht die im Abschnitt [Freigeben von Inhalten](#share) beschriebene Freigabefunktion über Tableau für Personen.

![Metrikfreigabe-Option](/tableau/current/de-de/mobile/mobile-user/de-de/Img/pulse_mobile_share.png)

### Anpassen der Registerkarte „Pulse“

Sie können die Registerkarte „Tableau Mobile Pulse“ anpassen, indem Sie Metriken sortieren und gruppieren. Sortieren Sie Metriken danach, vor wie kurzer Zeit Sie die Metrik verfolgt haben, oder gruppieren Sie Metriken, die eine Metrikdefinition oder Datenquelle gemeinsam haben.

1. Wählen Sie auf der Registerkarte „Pulse“ das Sortiersymbol aus.  
    ![Pfeilsymbol „Sortieren“](/tableau/current/de-de/mobile/mobile-user/de-de/Img/pulse_mobile_sort.png)
2. Wählen Sie aus, wie Ihre Metriken sortiert werden sollen, z. B. gruppiert nach Metrikdefinition und aufsteigend angeordnet.
3. Wählen Sie Übernehmen aus, um diese Sortierreihenfolge nur auf Tableau Mobile zu verwenden, oder wählen Sie Standardreihenfolge festlegen aus, um diese Sortierreihenfolge auch auf Ihre Tableau Pulse-Homepage, Ihre Slack-Zusammenfassung und Ihre E-Mail-Zusammenfassung anzuwenden.

### Überprüfen Sie Ihre Warnmeldungen

Sie erhalten eine Warnmeldung, wenn eine Metrik, der Sie folgen, einen ungünstigen Schwellenwert überschreitet oder einen neuen ungünstigen Trend aufweist. Mehr Informationen zu Warnmeldungen finden Sie unter [Erhalten von Tableau Pulse-Warnmeldungen](https://help.tableau.com/current/online/de-de/pulse_alerts.htm).

1. Wählen Sie auf der Registerkarte „Pulse“ das Symbol „Warnungen“ in der oberen rechten Ecke aus.
    
    ![Symbol für Pulse-Warnmeldungen](/tableau/current/de-de/mobile/mobile-user/de-de/Img/pulse_mobile_alert_icon.png)
2. Die Registerkarte Alle Warnungen zeigt Warnmeldungen der letzten 24 Stunden an. Um Metriken anzuzeigen, für die Sie Warnmeldungen deaktiviert haben, wählen Sie die Registerkarte Benachrichtigungen deaktiviert.

### Verwalten von Warnmeldungen für eine Metrik

Sie können steuern, ob Sie Warnmeldungen für einzelne Metriken erhalten.

#### Warnmeldungen deaktivieren

1. Wischen Sie auf der Registerkarte Alle Warnungen für eine Metrik nach links.
2. Wählen Sie Ausschalten aus. Mit dieser Option werden alle Warnmeldungen für diese Metrik deaktiviert.

#### Warnmeldungen aktivieren

1. Wischen Sie auf der Registerkarte Benachrichtigungen deaktiviert für eine Metrik nach links.
2. Wählen Sie Einschalten aus.

### Konfigurieren des Tableau-Widgets zum Anzeigen von Metriken auf Ihrem Startbildschirm

Das Tableau-Widget zeigt bis zu zwei Ihrer bevorzugten Pulse-Metriken an. Weitere Informationen über das Hinzufügen von Widgets auf Ihrem Gerät finden Sie unter [Widgets auf dem iPhone hinzufügen, bearbeiten und entfernen](https://support.apple.com/guide/iphone/add-edit-and-remove-widgets-iphb8f1bf206/26/ios/26) im iPhone-Benutzerhandbuch und unter [Apps, Verknüpfungen und Widgets auf Startbildschirmen hinzufügen](https://support.google.com/android/answer/9450271) in der Android-Hilfe.

1. Wählen Sie im Tableau Mobile-Navigationsbereich den Punkt Widget-Optionen aus.
    
    ![Tableau Mobile-Navigationsbereich mit hervorgehobenem Punkt „Widget-Optionen“](/tableau/current/de-de/mobile/mobile-user/de-de/Img/pulse_mobile_options1.png)
2. Die Metriken unter „Anzeigereihenfolge“ werden im Widget angezeigt. Die Metriken unter der Widget-Liste sind die restlichen Ihrer als Favoriten gekennzeichneten Metriken. Wählen Sie das Symbol ≡ aus, um eine Metrik nach oben oder nach unten zu verschieben. Wenn auf diesem Bildschirm keine Metriken angezeigt werden, fügen Sie Ihren Favoriten Metriken hinzu, denen Sie folgen, indem Sie das Sternchensymbol an einer Metrik aktivieren.
    
    ![Widget-Optionen, die die Metriken für Gesprächszeit und Wartezeit im Anzeigeabschnitt anzeigen](/tableau/current/de-de/mobile/mobile-user/de-de/Img/pulse_mobile_options2.png)
3. Wählen Sie in der oberen rechten Ecke der Widget-Optionen das Symbol für Einstellungen aus.
4. Deaktivieren Sie App-Sperre, und schalten Sie Offlinevorschauen aktivieren ein. Diese Einstellungen müssen so konfiguriert werden, damit das Tableau-Widget mit Ihren Daten synchronisiert werden kann. Wenn diese Einstellungen vom Administrator aktiviert oder deaktiviert werden, wenden Sie sich für Hilfe an Ihren Tableau-Administrator.
    
    ![Widget-spezifischer Einstellungsbildschirm für „App-Sperre“ und „Offlinevorschauen aktivieren“](/tableau/current/de-de/mobile/mobile-user/de-de/Img/pulse_mobile_options3.png)
5. Wenn Sie ein iOS-Gerät besitzen, wird zusätzlich die Einstellung **Systemzugriff** angezeigt. Aktivieren Sie diese Einstellung, damit das Pulse-Widget mit Ihren Daten synchronisiert werden kann, während Ihr Gerät gesperrt ist.

### Ein- und Ausblenden von Tableau Pulse-Empfehlungen

Der Abschnitt „Empfehlungen“ auf der Registerkarte "Pulse" zeigt Trendmetriken an. Sie können diesen Bereich ein- oder ausblenden.

1. Um den Abschnitt „Empfehlungen“ auszublenden, klicken Sie auf der Registerkarte „Pulse“ auf das X\-Symbol für die Karte „Empfehlungen für Sie“.
2. Um den Abschnitt „Empfehlungen“ wieder einzublenden, öffnen Sie die Tableau Mobile-Einstellungen, und wählen Sie dann Pulse-Empfehlungen anzeigen aus.

## Interagieren mit Offline-Arbeitsmappen und -Ansichten

Tableau Mobile speichert interaktive Vorschauen von Arbeitsmappen und Ansichten, auf die Sie zugreifen können, wenn Sie offline sind. Auf diese Weise stehen Ihnen Ihre Daten auch dann zur Verfügung, wenn Sie unterwegs und nicht mit dem Internet verbunden sind. Diese Vorschauen werden mit dem Stand der letzten Synchronisierung angezeigt, sodass Sie immer wissen, wie aktuell sie sind.

Vorschauen werden für Arbeitsmappen und Ansichten erstellt, die als Startseite festgelegt sind, für Arbeitsmappen und Ansichten in Ihren Favoriten sowie für Arbeitsmappen und Ansichten, die sich in Sammlungen befinden, die Sie zu Ihren Favoriten hinzugefügt haben.

Mit der Vorschau können Sie einen Bildlauf, eine Verschiebung und einen Zoom für eine Visualisierung ausführen, die QuickInfos zu Daten anzeigen und Markierungen hervorheben. Die folgenden Features sind jedoch nicht verfügbar: Filtern, kombinierte QuickInfos für mehrere ausgewählte Markierungen, QuickInfo in Visualisierungen und erweiterte Analysen wie Trends und Referenzlinien.

Wenn Sie online sind, werden diese Vorschauen angezeigt, während die neueste Ansicht geladen wird. Nachdem der Ladevorgang abgeschlossen ist, wechseln Sie automatisch von der Vorschau zur neuesten Ansicht. Wenn Sie mit der Vorschau interagieren, findet dieser Wechsel nicht statt, sodass Sie keine Analysen, die Sie durchgeführt haben, verlieren. Wenn Sie bereit sind, die neueste Ansicht aufzurufen, wählen Sie den Pfeil in der Fußzeile aus, um die Ansicht zu wechseln.

![Eine Visualisierung mit einer Meldung am unteren Rand, in der angegeben wird, dass die neueste Ansicht verfügbar ist und wann sie zuletzt synchronisiert wurde.](/tableau/current/de-de/mobile/mobile-user/de-de/Img/mobile_latest_view.png)

Wenn die Ansicht nicht geladen werden kann, wird eine Fehlermeldung angezeigt, und Sie haben die Möglichkeit, Fehlerdetails aufzurufen. Stellen Sie sicher, dass Sie über eine Verbindung verfügen und sich gegebenenfalls im VPN Ihres Unternehmens befinden, um die neueste Ansicht zu laden.

Sie können interaktive Vorschauen in den [App-Einstellungen](https://help.tableau.com/current/mobile/mobile-user/de-de/tableau_mobile_get_started.htm#Change) aktivieren oder deaktivieren. Beachten Sie, dass Tableau Server\-Administratoren manchmal interaktive Vorschauen für ganze Organisationen deaktivieren. Besonders komplexe Ansichten können auch dann als Bilder gerendert werden, wenn interaktive Vorschauen unterstützt werden. Ihr Administrator kann den Komplexitätsschwellenwert ändern. Wenn Ihnen oft statische Bilder angezeigt werden, bitten Sie Ihren Tableau-Administrator, [die clientseitigen Einstellungen für das Rendern anzupassen](https://help.tableau.com/current/mobile/mobile-admin/de-de/admin_mobile_snapshots.htm#optimize-clientside-rendering-with-tableau-server).

## Anpassen und Vergleichen von Metriken (eingestellt)

**Einstellung der alten Metrikfunktion**

Das alte Metrikfeature von Tableau wurde in Tableau Cloud im Februar 2024 und in Tableau Server in der Version 2024.2 eingestellt. Im Oktober 2023 hat Tableau die Möglichkeit zum Einbetten von alten Metriken in Tableau Cloud und in Tableau Server in der Version 2023.3 eingestellt. Mit Tableau Pulse haben wir eine verbesserte Erfahrung zum Verfolgen von Metriken und zum Stellen von Fragen zu Ihren Daten entwickelt. Weitere Informationen finden Sie unter [Erstellen von Metriken mit Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm), um etwas über die neue Erfahrung zu lernen, und unter [Erstellen von Metriken und Fehlerbehebung bei Metriken (veraltet)](https://help.tableau.com/current/online/de-de/metrics_create.htm), wo es um die eingestellte Funktion geht.

Dieser Abschnitt bezieht sich auf die veraltete Metrikfunktion. Informationen zu Tableau Pulse-Metriken auf Tableau Mobile finden Sie unter [Immer auf dem Laufenden mit Tableau Pulse Metriken](#pulse).

Metriken helfen Ihnen, Daten für wichtige Zahlen wie wöchentliche Umsätze nachzuverfolgen. Die Metriken sind für mobile Geräte optimiert und leicht verständlich. Weitere Informationen zu Kennzahlen finden Sie unter [Erstellen von Metriken und Fehlerbehebung bei Metriken](https://help.tableau.com/current/pro/desktop/de-de/metrics_create.htm).

Metriken verfügen über ein Feature, das nur auf Tableau Mobile verfügbar ist, mit dem Sie den auf der Zeitachse der Metrik angezeigten Datumsbereich anpassen und den Vergleich ändern können. Mit diesen Anpassungen können Sie sich auf die wichtigsten Daten konzentrieren.

1. Öffnen Sie eine Metrik und wählen Sie die Schaltfläche Anpassen und Vergleichen aus. Diese Schaltfläche wird nur für Metriken mit einer Zeitachse angezeigt.
2. Wählen Sie unter Datumsbereich den Bereich aus, den Sie auf der Zeitachse anzeigen möchten.
3. Wählen Sie unter Vergleichen mit das Datum aus, mit dem Sie den aktuellen Wert vergleichen möchten, oder wählen Sie Kein Vergleich aus. Dies wirkt sich auf den Änderungswert aus, der unterhalb des Metrikwerts angezeigt wird.
4. Um eine Vergleichszeile auf der Zeitachse der Metrik anzuzeigen, aktivieren Sie Vergleichszeile anzeigen.
5. Wählen Sie die Schaltfläche „Zurück“ aus, um die auf die Metrik angewandten Änderungen anzuzeigen.

![Tabelle mit einem Vergleich von metrischen Daten aus zwei Jahren](/tableau/current/de-de/mobile/mobile-user/de-de/Img/mobile_metrics_comparison.png)

### Metriken zeigen Daten aus der Perspektive des Eigentümers an

Wenn Sie eine Metrik anzeigen, kann es sein, dass Ihnen zu einer Kennzahl andere Zahlen angezeigt werden als in der verbundenen Ansicht. Dies liegt daran, dass einige Ansichten Daten basierend auf den Anmeldeinformationen des Betrachters filtern. Und da beim Abrufen der Daten für eine Metrik die Anmeldeinformationen des Eigentümers verwendet werden, sehen Sie die Daten aus der Perspektive ihres Eigentümers.

## Freigeben von Inhalten

Wenn Sie Inhalte über Tableau direkt für andere Benutzer freigeben, erhalten diese eine Benachrichtigung mit einem Link zu diesen Inhalten. Außerdem werden die Inhalte zu "Für mich freigegeben" hinzugefügt, sodass sie später leicht gefunden werden können. Benachrichtigungen können per E-Mail, im Benachrichtigungszentrum der App und in der App "Tableau for Slack" erfolgen, wenn die Site mit einem Slack-Workspace verbunden ist.

So geben Sie direkt über Tableau frei:

1. Wählen Sie bei dem Inhalt, den Sie freigeben möchten, das Freigabesymbol.
2. Wählen Sie Mit Personen über Tableau aus. Tableau Pulse-Metriken unterstützen nicht die Freigabeoption für Personen über Tableau.  
    ![Optionsmenü zur Freigabe](/tableau/current/de-de/mobile/mobile-user/de-de/Img/mobile_share_options.png)
3. Geben Sie den Namen oder Benutzernamen der Person ein, für die Sie eine Freigabe erteilen möchten, und wählen Sie dann den Benutzer aus der Liste aus. Diese Person muss ein Konto auf Ihrer Tableau-Site haben.
4. Wählen Sie den Sendepfeil aus.

Mit den unter Andere Optionen aufgeführten Freigabeoptionen können Sie den Link zum Inhalt kopieren oder den Link über andere installierte Drittanbieter-Apps senden. Sie senden jedoch keine Benachrichtigung in der Tableau- oder Slack-App, und der Inhalt wird nicht in der Liste "Für mich freigegeben" des Empfängers angezeigt.

Die Freigabe in Tableau gewährt dem Empfänger nicht die Berechtigung, die freigegebenen Inhalte anzuzeigen. Benutzer können den Zugriff auf Inhalte anfordern, für die sie keine Berechtigung haben, wenn die Zugriffsanforderung auf Ihrer Site aktiviert ist. Berechtigungen können in Tableau Mobile nicht konfiguriert werden. Verwenden Sie stattdessen Tableau Cloud oder Tableau Server in einem Webbrowser. Weitere Informationen finden Sie unter [Berechtigungen](https://help.tableau.com/current/server/de-de/permissions.htm).

## Verknüpfen zwischen Ansichten

Verknüpfungen von einer Tableau-Ansicht zu einer anderen werden direkt in Tableau Mobile geöffnet, anstatt in einem Browser. Daher müssen Sie nicht zurück in die App umschalten. Dies ist besonders wichtig, wenn Ihre Organisation Gruppen von Dashboard-Verknüpfungen verwendet, mit denen Sie zu anderem Tableau-Inhalt navigieren.

## Öffnen von externen Links zu Ansichten und Metriken

Wenn Ihnen jemand einen Link zu einer Ansicht oder Metrik sendet oder wenn Sie eine E-Mail-Benachrichtigung mit einem Link erhalten, können Sie den Link direkt in Tableau Mobile öffnen. Wählen Sie einfach den Link aus, und er wird entweder in der App oder in einem Webbrowser geöffnet und automatisch zur App umgeleitet. Wenn eine Eingabeaufforderung angezeigt wird, in der Sie um Erlaubnis zum Öffnen des Links in Tableau Mobile gebeten werden, erlauben Sie dies.

Wenn Sie einen Link für eine niedrigere Tableau Server\-Version als 2020.2 öffnen oder wenn Ihr Tableau-Administrator diese Funktion deaktiviert hat, wird der Link nicht automatisch in der App geöffnet. Stattdessen wird der Link in einem Webbrowser geöffnet, und Sie können das Banner In Tableau Mobile öffnen auswählen, um den Link in der App zu öffnen.

![Open in Tableau Mobile banner](/tableau/current/de-de/mobile/mobile-user/de-de/Img/mobile_open_banner.png)

Weitere Informationen dazu finden Sie unter [Steuern von Deep Linking für Tableau Mobile](https://help.tableau.com/current/mobile/mobile-admin/de-de/admin_mobile_links.htm).