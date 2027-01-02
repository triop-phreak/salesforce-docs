---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59b9b84e1312c636d7e409bd4018381186b3b78fcb94ca3c2d99fef9d933dfda
title: Tableau-Benutzerbeteiligung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/blueprint/bp_user_engagement.md
canonical_url: https://help.tableau.com/current/blueprint/de-de/bp_user_engagement.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aae7d4d6baa13be5765f65c9d1a156c18b49b9fe09deb049ba371af5190bd85c
description: Blueprint guidance on measuring direct and indirect user engagement such as logins and subscriptions.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau-Benutzerbeteiligung

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

Die Beteiligung ist ein Maß für das direkte und indirekte Benutzerverhalten. Die direkte Beteiligung umfasst den Aufruf eines Dashboards und dessen interaktive Nutzung, das Herstellen einer Verbindung zu einer Datenquelle und die Webdokumenterstellung. Die indirekte Beteiligung beinhaltet Abonnements und Warnungen, die ein Benutzer erhält. Tableau Server-Bereitstellungen verwenden das Tableau Server-Repository zum [Erstellen benutzerdefinierter Ansichten](https://help.tableau.com/current/server/de-de/adminview_postgres.htm) mit [Tableau Server Insights](https://github.com/tableau/community-tableau-server-insights). Tableau Cloud-Site-Administratoren haben Zugriff auf kuratierte Datenquellen mit dem Namen [Erkenntnisse für Admins](https://help.tableau.com/current/online/de-de/adminview_insights.htm).

### Häufigkeit von Anmeldungen

Wie oft haben sich Benutzer angemeldet? (Monatlich) – Zum Messen der Beteiligung beginnen Sie mit der Quantifizierung der Anzahl der Anmeldungen, der Benutzer, die sich einmalig und dann nicht noch einmal anmelden, und der Benutzer, die sich noch nie angemeldet haben. Wenn sich z. B. zwölf Benutzer einmal und dann nicht mehr angemeldet haben, sollten Sie den Grund dafür feststellen. Sie können TS Events sowohl in Tableau Server Insights als auch in „Erkenntnisse für Admins“ von Tableau Cloud verwenden.

![Ein Balkendiagramm stellt die Häufigkeit der Anmeldungen dar, wobei sich die Mehrheit der Benutzer nur einmal anmeldet.](/tableau/current/de-de/blueprint/de-de/Img/bp_user_engagement.png)

### Tage seit der letzten Anmeldung

Werden Inhalte gewohnheitsmäßig genutzt? (Monatlich) – Die Quantifizierung der Anzahl der Tage seit der letzten Anmeldung ist ein guter Indikator für das Interesse von Benutzern an Tableau. Wenn sich beispielsweise 4.065 Benutzer innerhalb von 0 bis 49 Tagen bei Tableau Server angemeldet haben, ist die Nutzung von Tableau hoch. Dies kann insbesondere hilfreich sein, wenn diese Zahlen mit Daten aus dem Personalwesen verknüpft werden, um die Nutzung in einer Abteilung oder in einem Team festzustellen. Sie können TS Users sowohl in Tableau Server Insights als auch in „Erkenntnisse für Admins“ von Tableau Cloud verwenden.

![Ein Balkendiagramm stellt die Häufigkeit der Anmeldungen im Zeitverlauf visuell dar, mit einer bemerkenswerten Konzentration innerhalb der ersten 50 Tage.](/tableau/current/de-de/blueprint/de-de/Img/bp_user_engagement_1.png)

### Abonnements und Warnungen

Wurden Abonnements und Benachrichtigungen an Benutzer gesendet? (Monatlich) – Es ist wichtig, das sowohl die direkte Aktivität (Veröffentlichen, Anzeigen und Interagieren) wie die indirekte Aktivität (Abonnements und Warnungen) in Tableau berücksichtigt wird. Auch wenn Benutzer nicht direkt Inhalte interaktiv nutzen, erhalten sie eventuell E-Mails von Abonnements und Benachrichtigungen. Deren Umfang kann durch Filtern mit den Ereignissen „Abonnement senden...“ und „Datengesteuerte Warnung senden...“ gesteuert werden. Sie können TS Events sowohl in Tableau Server Insights als auch in „Erkenntnisse für Admins“ von Tableau Cloud verwenden.

![Ein horizontales Balkendiagramm zeigt die Anzahl der von einer Benutzerliste abonnierten Abonnements und Benachrichtigungen an.](/tableau/current/de-de/blueprint/de-de/Img/bp_user_engagement_3.png)

### Community-Beteiligung

Bekommen Benutzer den erforderlichen Support? Die Quantifizierung der Daten zur Benutzerbeteiligung in Ihrer internen Tableau-Community kann dazu beitragen, wiederkehrende Fragen und allgemeine Akzeptanzprobleme aufzudecken. In diesem Beispiel geht es um die Messung der Auswirkungen eines Data Doctor-Programms innerhalb einer internen Community.

Beliebte Metriken sind die Anzahl der Data Doctor-Termine über einen bestimmten Zeitraum und der Prozentsatz der wiederkehrenden Gleichgesinnten, die Fragen stellen, die zusammen einen Anhaltspunkt für die Menge und den Schwerpunkt der Probleme Ihrer Benutzer geben. Weitere Metriken können das Wachstum des Data Doctor- oder Tableau Champions-Teams oder die Anzahl der Teilnehmer an den Tableau Days sein.

![Metriken zum Community-Engagement](/tableau/current/de-de/blueprint/de-de/Img/bp_community_engagement_metrics.jpg)