---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 45e4a2a528881f521432ff506680117fc4792dee0e8b8e9fe57820ef9f4120ab
title: Verfolgen von Metriken und Verwalten von Followern in Tableau Pulse
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/pulse_manage_followers.md
canonical_url: https://help.tableau.com/current/online/de-de/pulse_manage_followers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9bc6df0ccf3125b04621490d6eead0a2316f5cbd29fb5b5a3669d58fc6723c6d
description: How to add and remove followers for metrics in Tableau Pulse.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Verfolgen von Metriken und Verwalten von Followern in Tableau Pulse

Sie können Metriken von Tableau Pulse stets im Blick behalten, indem Sie sie verfolgen. Follower sind an die jeweilige Metrik gebunden und nicht an die Metrikdefinition. Auf diese Weise können Sie die Metriken verfolgen, die für Ihre Rolle festgelegt sind, und erhalten nur relevante Erkenntnisse. Immer wenn Sie eine Metrik filtern, erstellen Sie eine neue Metrik, sofern noch keine Metrik mit dieser Filterkombination vorhanden ist. Follower werden nicht von der zuvor von Ihnen aufgerufenen Metrik übernommen. Sie müssen daher die neue Metrik verfolgen. Weitere Informationen zum Erstellen von Metriken finden Sie unter [Metriken erstellen](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#create-metrics) (Erstellen von Metriken).

## Metriken verfolgen

1. Öffnen Sie die Metrik, die Sie verfolgen möchten.
2. Wählen Sie Folgen aus. Sie können auch das Menü Mehr Aktionen (...) aus einer Metrikkarte auswählen und dort Folgen wählen.

Sie werden diese Metrik auf Ihrer Tableau Pulse-Homepage und in Zusammenfassungen sehen. Informationen über das Konfigurieren Ihrer Zusammenfassungen finden Sie unter [Verwalten Ihrer Tableau Pulse-Zusammenfassung](https://help.tableau.com/current/online/de-de/pulse_explore_metrics.htm#manage-digest).

Wenn Sie zwei oder mehr Metriken verfolgen, bietet Tableau Pulse eine Erkenntniszusammenfassung in Zusammenfassungen und auf der Tableau Pulse-Homepage, damit Sie schnell die neuesten Aktualisierungen für Ihre Metriken erhalten. Damit diese Zusammenfassungen angezeigt werden, muss Ihr Tableau-Administrator die Site-Einstellung für Erkenntniszusammenfassungen aktivieren. Weitere Informationen finden Sie unter [Aktivieren von Erkenntniszusammenfassungen für Metriken](https://help.tableau.com/current/online/de-de/pulse_set_up.htm#pulse-insight-summaries).

## Metriken nicht mehr verfolgen

1. Öffnen Sie die Metrik, die Sie mehr verfolgen möchten.
2. Wählen Sie Folge ich aus. Sie können auch das Menü Mehr Aktionen (...) aus einer Metrikkarte auswählen und dort Nicht mehr folgen wählen.

Wenn Sie einer Metrik nicht mehr folgen, wird sie nicht mehr auf Ihrer Tableau Pulse-Homepage oder in Ihren Zusammenfassungen angezeigt. Wenn Sie einer Metrik als Teil einer Benutzergruppe folgen, können Sie das Verfolgen der Metrik nicht aufheben. Die Gruppe muss aus der Follower-Liste entfernt werden. Weitere Informationen finden Sie unter [Follower entfernen](#remove).

## Hinzufügen von Followern

Sie können einzelne Benutzer oder Benutzergruppen als Follower zu einer Metrik hinzufügen.

1. Öffnen Sie die Metrik, zu der Sie Follower hinzufügen möchten.
2. Wählen Sie die Schaltfläche Follower aus.
3. Geben Sie im Suchfeld den Namen des Benutzers oder der Gruppe ein, den Sie hinzufügen möchten.
4. Wählen Sie Hinzufügen aus.

Wenn Benutzer als Teil einer Gruppe zu einer Metrik hinzufügen, können sich diese Benutzer nicht selbst einzeln entfernen. Wenn Sie möchten, dass Benutzer die Kontrolle über die von ihnen verfolgten Metriken haben, fügen Sie sie als Einzelpersonen hinzu.

## Follower entfernen

1. Öffnen Sie die Metrik, für der Sie Follower entfernen möchten.
2. Wählen Sie die Schaltfläche Follower aus.
3. Wählen Sie neben dem Namen des Followers Entfernen aus.

Follower werden nicht benachrichtigt, wenn sie aus einer Metrik entfernt werden. Seien Sie daher beim Entfernen von Gruppen von Followern vorsichtig. Wenn Benutzer in einer Gruppe mehr Zusammenfassungen von Tableau Pulse erhalten, als sie möchten, können sie Zusammenfassungen für einen Kanal deaktivieren oder die Häufigkeit der Zusammenfassungen verringern, indem sie ihre Einstellungen anpassen. Benutzer können auch Benachrichtigungen für einzelne Metriken deaktivieren. Weitere Informationen finden Sie unter [Verwalten Ihrer Tableau Pulse-Zusammenfassung](https://help.tableau.com/current/online/de-de/pulse_explore_metrics.htm#manage-digest) und [Ausschalten von Warnmeldungen für eine Metrik](https://help.tableau.com/current/online/de-de/pulse_alerts.htm#turn-off).