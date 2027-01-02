---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 99b106d3ba1c276a158cab1fea18950737fda0b8e4796acbdf24780af7e853aa
title: Utente Guest
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/users_guest.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/users_guest.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0a182fc09f822861246ff643c4b0fccbeea9e9364cc4043132582f1ca8759514
description: Enable or disable the Guest user for core-based Tableau Server licenses.
---
[Passa al contenuto principale](#main-content)

# Utente Guest

Le licenze di Tableau Server basate su core includono un’opzione utente Guest, che consente agli utenti di accedere alle viste di Tableau senza disporre di un account sul server.

L’accesso degli utenti Guest è abilitato per impostazione predefinita quando Tableau Server è installato con una licenza basata su core.Non è disponibile con una licenza basata sull’utente.Se non intendi utilizzare l’accesso utente Guest, è consigliabile disattivarlo.

L’accesso Guest consente agli utenti solo di visualizzare e interagire con le viste di Tableau e con i commenti su tali viste.L’utente Guest non può navigare nell’interfaccia di Tableau Server o visualizzare gli elementi dell’interfaccia server presenti nella vista come il nome utente, le impostazioni dell’account e così via.Per maggiori informazioni sulle licenze, consulta [Gestire le licenze](https://help.tableau.com/current/server-linux/it-it/license_manage.htm).

**Suggerimento:** per condividere le viste con gli utenti Guest, fornisci dei collegamenti URL o incorpora le viste nelle pagine Web.Per maggiori informazioni, consulta la [Guida dell’utente Tableau](https://help.tableau.com/current/pro/desktop/it-it/shareworkbooks.htm).

## Autorizzazioni dell’utente Guest

Un utente Guest può eseguire le seguenti operazioni:

- **Cartelle di lavoro e viste**: Visualizza, Esporta immagine, Dati di riepilogo, Visualizza commenti, Filtra, Dati completi, Modifica Web, Download (per salvare una copia locale)
- **Origini dati**: Visualizza e Scarica

Se aggiungi un utente Guest a un gruppo con un livello superiore di accesso a una risorsa di contenuto, l’accesso dell’utente Guest non va oltre le autorizzazioni sopraelencate. L’account utente Guest tuttavia dovrà rispettare impostazioni di autorizzazione più restrittive.

L’utente Guest può accedere ai dati solo con credenziali incorporate o laddove le credenziali non siano richieste.L’utente Guest non può accedere a un’origine dati che richiede all’utente le credenziali.Consulta [Accesso ai dati per le origini dati pubblicate di Tableau](https://help.tableau.com/current/server/it-it/permissions.htm#data-access-for-published-tableau-data-sources).

## Abilitare o disabilitare l’accesso Guest

Per modificare le impostazioni dell’account Guest nel server o nel sito è necessario essere amministratore del server.

**Nota:** l’abilitazione dell’utente Guest per un sito può aumentare il numero di potenziali visualizzatori simultanei oltre l’elenco di utenti previsto.La vista amministrativa Stato > Traffico verso le viste può fornire supporto per misurare l’attività.

1. Nel menu del sito, fai clic su **Gestisci tutti i siti**, quindi su Impostazioni \> Generale.
2. Per Accesso guest, seleziona o deseleziona **Abilita accesso guest**.
3. Fai clic su **Salva**.

Questa operazione abilita l’utente Guest su tutti i siti.Per un sito specifico puoi accedere alle stesse impostazioni.Per impedire l’accesso Guest per un sito:

1. Nel menu del sito, seleziona un sito.
2. Fai clic su Impostazioni e, nella scheda Generali, deseleziona la casella di controllo Abilita accesso guest per questo sito.

Se l’account Guest è abilitato in alcuni o tutti i siti e disattivi l’accesso Guest a livello di server, l’accesso verrà disattivato anche per tutti i siti.

Nota: puoi disattivare l’accesso utente Guest a livello di server o di sito; tuttavia, non puoi rimuovere l’utente.Di conseguenza, sebbene nessun utente possa accedere ai dati o alle viste senza accedere al server, l’utente Guest continuerà a visualizzare l’elenco degli utenti del sito e gli elenchi dei gruppi a cui è stato aggiunto.

## Ulteriori caratteristiche dell’account Guest

L’utente Guest è unico nei seguenti ulteriori modi:

- Come singolo account utente, rappresenta tutti gli utenti non autenticati che accedono alle viste di Tableau.
- Se abilitato, è membro del gruppo Tutti gli utenti.
- È possibile aggiungerlo come membro di altri gruppi in un sito.
- Non è possibile modificarlo o selezionarlo come proprietario di una risorsa del contenuto.
- All’account non è consentito salvare le viste personalizzate.
- L’utente Guest non può essere utilizzato in un filtro utente.
- Non è possibile eliminare l’account; tuttavia, è possibile disattivarlo deselezionando la casella di controllo descritta nella procedura precedente.