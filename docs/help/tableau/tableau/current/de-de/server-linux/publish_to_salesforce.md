---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c6329313359c2b181e1750dd52ccb5dc37aa6a08e2be1c554bf208783dfae04
title: Veröffentlichen von Ansichten in Salesforce
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/publish_to_salesforce.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/publish_to_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d37be5a16145e68a5c9faecd05e7f439700710b926ad201d000b01970c5d0910
description: Publish Tableau views to a Salesforce CRM Analytics app or Lightning page.
products:
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Veröffentlichen von Ansichten in Salesforce

Bringen Sie Ihre Ansichten aus Tableau Cloud oder Tableau Server direkt in Ihr Salesforce-Ökosystem, indem Sie Ansichten in einer CRM Analytics-App oder auf einer Salesforce Lightning-Seite veröffentlichen.

Weitere Informationen finden Sie unter [Veröffentlichen von Tableau-Inhalt in CRM Analytics](https://help.salesforce.com/s/articleView?id=sf.bi_publish_tableau_online.htm&type=5) in der Salesforce-Hilfe.

## Voraussetzungen

Eine vollständige Liste der [Voraussetzungen](https://help.salesforce.com/s/articleView?id=sf.bi_tableauviews_setup_prereq.htm&type=5) ist in der Salesforce-Hilfe aufgeführt, einschließlich erforderlicher Lizenzen, Kontoeinrichtung und Berechtigungen.

## Veröffentlichen einer Ansicht in Salesforce

Wählen Sie eine oder mehrere Ansichten aus, inklusive Dashboards, Blätter und Storys. Wählen Sie dann ein Ziel aus einer Liste von CRM Analytics-Apps aus, auf die Sie Zugriff zum Bearbeiten oder Verwalten haben.

1. Wählen Sie die Ansicht aus, die in Salesforce veröffentlicht werden soll.

**Hinweis**: Sie können maximal 25 Ansichten gleichzeitig auswählen, um sie in Salesforce zu veröffentlichen.

3. Wählen Sie in Aktionen die Option In Salesforce veröffentlichen aus.
4. Wählen Sie die Salesforce-Anmeldeinformationen aus, die Sie zum Veröffentlichen verwenden möchten.
5. Wählen Sie die Ziel-App aus, in der veröffentlicht werden soll. Ihnen werden nur Apps angezeigt, die Sie mit dem angemeldeten Salesforce-Benutzer bearbeiten oder verwalten können.
  
![Das Dialogfeld "In Salesforce veröffentlichen" mit der Liste der Apps, zwischen denen Sie wählen können.](/tableau/current/de-de/server-linux/de-de/Img/publish-to-salesforce-dialog.png)  
9. Klicken Sie auf Veröffentlichen.

## Wer kann die veröffentlichte Ansicht in Salesforce sehen?

Wenn Sie eine Ansicht in Salesforce veröffentlichen, kann jeder mit Zugriff auf die ausgewählte CRM Analytics-App oder Lightning-Seite sehen, dass der Inhalt vorhanden ist. Die Ansicht selbst ist aber nur für Benutzer sichtbar, die mit vorhandenen Tableau-Berechtigungen angemeldet sind.