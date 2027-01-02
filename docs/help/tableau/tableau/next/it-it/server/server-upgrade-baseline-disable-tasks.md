---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a57e7355887cd8ee739f227dc6246bf75c74c1f283b6c69f0d66884f8eebaebb
title: "Upgrade del server: disabilitare le attività pianificate"
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/server-upgrade-baseline-disable-tasks.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/server-upgrade-baseline-disable-tasks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a2b8cc7c295cd57a79a72e3daccc94eb53a15d504ce545968cc58531509e65ed
description: Disable scheduled tasks before upgrading Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Upgrade del server: disabilitare le attività pianificate

**Importante:** è consigliabile disabilitare le attività pianificate prima di eseguire un upgrade. Sono inclusi tutti gli aggiornamenti del contenuto dei dati e l’operazione deve essere eseguita prima di creare il backup pre-upgrade. Questo potrebbe comportare la disabilitazione dei processi attivati all’esterno di Tableau Server, come quelli avviati tramite aggiornamenti delle estrazioni basati su API REST o utilizzando tabcmd.

Esegui questa procedura per disabilitare tutti gli aggiornamenti delle estrazioni, i flussi e le sottoscrizioni pianificati.

1. [Accedere all’area di amministrazione di Tableau Server](https://help.tableau.com/v0.0/server/it-it/sign_in_server_admin.htm) come amministratore di Tableau Server.
2. Vai alla pagina Pianificazioni a livello di server:
    
    - In un sistema Tableau Server in cui è presente un solo sito (Predefinito), fai clic su Pianificazioni nel riquadro sinistro.
    - In un sistema Tableau Server con più siti, fai clic su Gestisci tutti i siti nel menu a discesa nella parte superiore del riquadro sinistro, quindi fai clic su Pianificazioni.
3. Nella pagina Pianificazioni fai clic su Seleziona tutto.
4. Scegli Disabilita dal menu Azioni, quindi fai clic su Disabilita nel messaggio visualizzato.

Passa a: [Upgrade di un server singolo: eseguire il programma di installazione](https://help.tableau.com/v0.0/server/it-it/server-upgrade-baseline-singlenode-setup.htm) o [Upgrade multi-nodo: eseguire il programma di installazione](https://help.tableau.com/v0.0/server/it-it/server-upgrade-baseline-multinode-setup.htm)