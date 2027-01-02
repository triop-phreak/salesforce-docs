---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce063df5e3be4ab138d56ada802cf70e704776d56bc21d837ff856bdcca97003
title: "Upgrade del server: disabilitare le attività pianificate"
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/server-upgrade-baseline-disable-tasks.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/server-upgrade-baseline-disable-tasks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d09bacb7951e84469ea1e5706a16bbb3c1ae92437ce769edd2e267e0a521e0f
description: Disable scheduled tasks before upgrading Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Upgrade del server: disabilitare le attività pianificate

**Importante:** è consigliabile disabilitare le attività pianificate prima di eseguire un upgrade. Sono inclusi tutti gli aggiornamenti del contenuto dei dati e l’operazione deve essere eseguita prima di creare il backup pre-upgrade. Questo potrebbe comportare la disabilitazione dei processi attivati all’esterno di Tableau Server, come quelli avviati tramite aggiornamenti delle estrazioni basati su API REST o utilizzando tabcmd.

Esegui questa procedura per disabilitare tutti gli aggiornamenti delle estrazioni, i flussi e le sottoscrizioni pianificati.

1. [Accedere all’area di amministrazione di Tableau Server](https://help.tableau.com/v0.0/server-linux/it-it/sign_in_server_admin.htm) come amministratore di Tableau Server.
2. Vai alla pagina Pianificazioni a livello di server:
    
    - In un sistema Tableau Server in cui è presente un solo sito (Predefinito), fai clic su Pianificazioni nel riquadro sinistro.
    - In un sistema Tableau Server con più siti, fai clic su Gestisci tutti i siti nel menu a discesa nella parte superiore del riquadro sinistro, quindi fai clic su Pianificazioni.
3. Nella pagina Pianificazioni fai clic su Seleziona tutto.
4. Scegli Disabilita dal menu Azioni, quindi fai clic su Disabilita nel messaggio visualizzato.

Passa a: [Upgrade di un server singolo: eseguire il programma di installazione](https://help.tableau.com/v0.0/server-linux/it-it/server-upgrade-baseline-singlenode-setup.htm) o [Upgrade multi-nodo: eseguire il programma di installazione](https://help.tableau.com/v0.0/server-linux/it-it/server-upgrade-baseline-multinode-setup.htm)