---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d0e3967662262fff91514a8ce0edd0bb90a6ca5bba1062f90ced7452eed44188
title: Controllare i collegamenti diretti per Tableau Mobile
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/mobile/mobile-admin/admin_mobile_links.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/it-it/admin_mobile_links.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4827d9a81f7fea4f53dd8f63860646cf2599fd2b83ce3b7916955b0299424ed5
description: I collegamenti alle viste e alle metriche vengono aperti in Tableau Mobile, se sono abilitati i collegamenti diretti
---
[Passa al contenuto principale](#main-content)

# Controllare i collegamenti diretti per Tableau Mobile

I collegamenti alle viste e alle metriche vengono aperti in Tableau Mobile, se sono abilitati i collegamenti diretti. Quando gli utenti selezionano i collegamenti a questi tipi di contenuti, i collegamenti vengono aperti direttamente nell’app oppure in un browser Web e reindirizzati automaticamente all’app.

Tieni presente che anche se i collegamenti alle viste (singole dashboard o singoli fogli di una cartella di lavoro) vengono aperti in Tableau Mobile, i collegamenti a intere cartelle di lavoro o interi progetti non vengono aperti nell’app. Per una panoramica dei tipi di contenuto in Tableau, consulta [Esplorare il proprio sito Tableau](https://help.tableau.com/current/pro/desktop/it-it/navigating.htm).

## Disabilitare i collegamenti diretti a Tableau Mobile

Per impostazione predefinita, i collegamenti diretti sono abilitati. Se si disabilitano i collegamenti diretti, i collegamenti verranno aperti in un browser Web anziché in Tableau Mobile.

Per disabilitare i collegamenti diretti, immetti quanto segue nell’interfaccia della riga di comando di Tableau Services Manager:

`tsm configuration set -k mobile.deep_linking.on_prem.enabled -v false`

Per maggiori informazioni, consulta [Opzioni di tsm configuration set](https://help.tableau.com/current/server/it-it/cli_configuration-set_tsm.htm#mobile_link).

## Differenze nel comportamento dei collegamenti diretti

Quando un utente tenta di aprire un collegamento a una vista o a una metrica in Tableau Mobile, il comportamento dipende da:

- La versione di Tableau collegata
- Il tipo di dispositivo mobile utilizzato
- L’origine del collegamento:

- Copiato dalla barra degli indirizzi del browser  
    oppure
- Generato da sottoscrizioni, avvisi o dalla finestra di dialogo Condividi. Per ulteriori informazioni su queste funzionalità, consulta [Creare una sottoscrizione a una vista o cartella di lavoro](https://help.tableau.com/current/pro/desktop/it-it/subscribe_user.htm), [Inviare avvisi basati sui dati](https://help.tableau.com/current/pro/desktop/it-it/data_alerts.htm) oppure [Condividere contenuti Web](https://help.tableau.com/current/pro/desktop/it-it/shareworkbooks.htm).

**Nota:** i collegamenti a contenuti diversi da viste e metriche vengono aperti nel browser, non in Tableau Mobile.

<table class="table--plain"><thead><tr><th>Versione di Tableau</th><th>Dispositivo</th><th>Comportamento</th></tr></thead><tbody><tr><td rowspan="2">Tableau Cloud</td><td>Android</td><td>I collegamenti a viste inviate da sottoscrizioni oppure avvisi o collegamenti copiati o inviati dalla finestra di dialogo Condividi vengono aperti direttamente nell’app.<p>I collegamenti alle viste copiati dalla barra degli indirizzi vengono aperti nel browser e reindirizzati all’app.</p><p>I collegamenti alle metriche da qualsiasi origine vengono aperti nell’app.</p></td></tr><tr><td>iOS</td><td>I collegamenti da sottoscrizioni, avvisi o condivisioni vengono aperti direttamente nell’app.<p>I collegamenti copiati dalla barra degli indirizzi vengono aperti direttamente nell’app per iOS 13 e versioni successive. Per iOS 12 e versioni precedenti, i collegamenti vengono aperti nel browser e reindirizzati all’app.</p></td></tr><tr><td>Tableau Server</td><td>Android e iOS</td><td>Sia i collegamenti da sottoscrizioni, avvisi o condivisioni che i collegamenti copiati dalla barra degli indirizzi vengono aperti nel browser e reindirizzati all’app.</td></tr></tbody></table>