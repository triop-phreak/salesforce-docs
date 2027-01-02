---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1081fe9e1727eb64239ea93f47e303caa4f5a07349fc2fa69c0299ea6c84b03a
title: Pubblicare viste in Salesforce
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/publish_to_salesforce.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/publish_to_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7207ea054866d11669c39be8a07975affb1c5696718783008ddc2988bd2b63ef
description: Publish Tableau views to a Salesforce CRM Analytics app or Lightning page.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Pubblicare viste in Salesforce

Porta le tue viste da Tableau Cloud o Tableau Server direttamente nel tuo ecosistema Salesforce pubblicandole in un’app CRM Analytics o in una pagina Salesforce Lightning.

Per maggiori informazioni, consulta [Publish Tableau Content to CRM Analytics](https://help.salesforce.com/s/articleView?id=sf.bi_publish_tableau_online.htm&language=en_US&type=5) nella Guida di Salesforce.

## Prerequisiti

Per un elenco completo dei [prerequisiti](https://help.salesforce.com/s/articleView?id=sf.bi_tableauviews_setup_prereq.htm&type=5), incluse le licenze richieste, la configurazione dell’account e le autorizzazioni, consulta la Guida di Salesforce.

## Pubblicare una vista in Salesforce

Seleziona una o più viste, inclusi dashboard, fogli e storie. Quindi, scegli una destinazione da un elenco di app CRM Analytics a cui hai accesso per la modifica o la gestione.

1. Seleziona la vista di cui vuoi eseguire la pubblicazione in Salesforce.

**Nota**: puoi selezionare un massimo di 25 viste alla volta da pubblicare in Salesforce.

3. Per Azioni seleziona Pubblica in Salesforce.
4. Seleziona le credenziali di Salesforce da utilizzare per la pubblicazione.
5. Seleziona l’app di destinazione in cui vuoi eseguire la pubblicazione. Puoi visualizzare solo le app che puoi modificare o gestire con l’utente Salesforce che ha eseguito l’accesso.
  
![Finestra di dialogo Pubblica in Salesforce che mostra l’elenco delle app tra cui scegliere.](/tableau/current/it-it/server-linux/it-it/Img/publish-to-salesforce-dialog.png)  
9. Fai clic su Pubblica.

## Chi può visualizzare la vista pubblicata in Salesforce?

Quando pubblichi una vista in Salesforce, chiunque abbia accesso all’app CRM Analytics o alla pagina Lightning selezionata può visualizzare il contenuto esistente. Tuttavia, solo coloro che hanno eseguito l’accesso con le autorizzazioni di Tableau esistenti possono visualizzare la vista.