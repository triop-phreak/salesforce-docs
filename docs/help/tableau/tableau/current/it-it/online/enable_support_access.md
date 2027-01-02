---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 105758e1b50eef6a26292a9edfe9e10fb615dae82b64f6630ede115e1d403170
title: Attivare l’accesso al supporto
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/enable_support_access.md
canonical_url: https://help.tableau.com/current/online/it-it/enable_support_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba96797f10c56beca1c189d832a492742db22274c7a23d66765775899bc7de9f
description: Enable or disable Tableau Support access to your Tableau Cloud site for troubleshooting.
---
[Passa al contenuto principale](#main-content)

# Attivare l’accesso al supporto

Gli amministratori di Tableau Cloud possono consentire ai tecnici approvati del supporto di Tableau di accedere al proprio sito Tableau Cloud per facilitare la risoluzione di un caso di assistenza. Per impostazione predefinita, questa caratteristica è disabilitata per tutti i siti. Attiva la funzione per consentire l’accesso all’assistenza.

1. In un browser Web, accedi a Tableau Cloud come amministratore del sito e vai sul sito in cui desideri consentire l’accesso al supporto.
2. Dal pannello di navigazione, fai clic su Impostazioni.
3. In Accesso dell’assistenza di Tableau, seleziona **Consenti all’assistenza di Tableau di accedere al sito**.
4. Fai clic su Salva.

Se questa opzione è abilitata, ai tecnici del supporto di Tableau viene assegnato il ruolo **Utente di supporto** e viene concesso loro l’accesso a livello di amministratore al sito e al relativo contenuto. I tecnici del supporto di Tableau utilizzano questo accesso per raccogliere informazioni per diagnosticare e riprodurre problemi. I tecnici del supporto di Tableau non sono in grado di apportare modifiche al sito, a meno che tu non li autorizzi appositamente.

Il ruolo Utente di supporto può essere assegnato solo ai tecnici del supporto di Tableau. Non puoi aggiungere questo ruolo a utenti nuovi o esistenti del sito. Gli utenti assegnati al ruolo **Utente di supporto** non contano a fronte del limite di utenti del sito. Per visualizzare gli utenti che dispongono del ruolo **Utente di supporto** nel sito, fai clic sulla scheda **Utenti**.

## Disabilitare l’accesso al supporto

Quando disabiliti l’accesso al supporto, gli utenti con ruolo Utente di supporto che sono connessi al sito vengono automaticamente disconnessi. Se non disabiliti l’accesso al supporto, tutti gli utenti con il ruolo Utente di supporto dovranno autoeliminarsi entro un massimo di 16 giorni. Qualsiasi contenuto di proprietà di un utente con il ruolo Utente di supporto verrà riassegnato all’amministratore del sito designato da più tempo.