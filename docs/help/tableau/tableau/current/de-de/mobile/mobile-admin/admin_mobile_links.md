---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6983fb79832253037cf440dd063cf837176739f4beeebab7ba2274f33e3a283f
title: Steuern von Deep Linking für Tableau Mobile
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/mobile/mobile-admin/admin_mobile_links.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/de-de/admin_mobile_links.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a5376135eee0beb5b97168bdd0479b7604956387c628263f7d3c4f3d0aeb74a
description: Links zu Ansichten und Metriken werden in Tableau Mobile geöffnet, wenn Deep Linking aktiviert ist
---
[Zum Hauptinhalt springen](#main-content)

# Steuern von Deep Linking für Tableau Mobile

Links zu Ansichten und Metriken werden in Tableau Mobile geöffnet, wenn Deep Linking aktiviert ist. Wenn Benutzer Links zu diesen Inhaltstypen auswählen, werden die Links entweder direkt in der App oder in einem Webbrowser geöffnet und automatisch zur App umgeleitet.

Hinweis: Während Links zu Ansichten (einzelnen Dashboards oder Blättern innerhalb einer Arbeitsmappe) in Tableau Mobile geöffnet werden, werden Links zu kompletten Arbeitsmappen oder Projekten nicht in der App geöffnet. Einen Überblick über die Inhaltstypen in Tableau finden Sie unter [Tour Ihrer Tableau-Site](https://help.tableau.com/current/pro/desktop/de-de/navigating.htm).

## Deaktivieren von Deep Linking für Tableau Mobile

Deep Linking ist standardmäßig aktiviert. Wenn Sie Deep Linking deaktivieren, werden Links in einem Webbrowser anstelle von Tableau Mobile geöffnet.

Geben Sie in der Befehlszeilenschnittstelle für Tableau Services Manager Folgendes ein, um Deep Linking zu deaktivieren:

`tsm configuration set -k mobile.deep_linking.on_prem.enabled -v false`

Weitere Informationen finden Sie unter [tsm configuration set-Optionen](https://help.tableau.com/current/server/de-de/cli_configuration-set_tsm.htm#mobile_link).

## Unterschiede im Deep-Linking-Verhalten

Wenn ein Benutzer versucht, einen Link zu einer Ansicht oder Metrik in Tableau Mobile zu öffnen, hängt das Verhalten von folgenden Faktoren ab:

- Die verknüpfte Version von Tableau
- Der Typ des verwendeten Mobilgeräts
- Die Quelle des Links:

- In der Adressleiste des Browsers kopiert  
    oder
- Von Abonnements, Warnungen oder dem Dialogfeld "Freigeben" generiert Weitere Informationen zu diesen Features finden Sie unter [Erstellen eines Abonnements für eine Ansicht oder Arbeitsmappe](https://help.tableau.com/current/pro/desktop/de-de/subscribe_user.htm), [Senden von datengesteuerten Warnungen](https://help.tableau.com/current/pro/desktop/de-de/data_alerts.htm) oder [Freigeben von Webinhalten](https://help.tableau.com/current/pro/desktop/de-de/shareworkbooks.htm).

**Hinweis:** Links zu anderen Inhalten als Ansichten und Metriken werden im Browser und nicht in Tableau Mobile geöffnet.

<table class="table--plain"><thead><tr><th>Tableau-Version</th><th>Gerät</th><th>Verhalten</th></tr></thead><tbody><tr><td rowspan="2">Tableau Cloud</td><td>Android</td><td>Links zu Ansichten, die von Abonnements oder Warnungen gesendet wurden, oder Links, die aus dem Dialogfeld "Freigeben" kopiert oder gesendet wurden, werden direkt in der App geöffnet.<p>Links zu Ansichten, die aus der Adressleiste kopiert wurden, werden im Browser geöffnet und zur App umgeleitet.</p><p>Links zu Metriken aus einer beliebigen in der App geöffneten Quelle.</p></td></tr><tr><td>iOS</td><td>Links aus Abonnements, Benachrichtigungen oder dem Freigabedialogfeld werden direkt in der App geöffnet.<p>Links, die aus der Adressleiste kopiert wurden, werden unter iOS&nbsp;13 und höher direkt in der App geöffnet. Unter iOS&nbsp;12 und früher werden Links im Browser geöffnet und zur App umgeleitet.</p></td></tr><tr><td>Tableau Server</td><td>Android und iOS</td><td>Links aus Abonnements, Benachrichtigungen oder dem Freigabedialogfeld und Links, die aus der Adressleiste kopiert wurden, werden im Browser geöffnet und zur App umgeleitet.</td></tr></tbody></table>