---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae4edc4dd0fbd871bb34ed5a4b09e4bbbddc7c6ce749501bc08d034b746e0cfb
title: Personalizzare il server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/customize.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 10454d7024e416ff539057c5fed5d5c95b64adec3589f054746ee06e1033b9eb
description: Customize Tableau Server web pages with your company name, logos, language, and locale.
---
[Passa al contenuto principale](#main-content)

# Personalizzare il server

Puoi personalizzare le pagine Web di Tableau Server per adattarlo alla tua azienda o gruppo. Puoi eseguire le seguenti personalizzazioni:

- Modificare il nome del server visualizzato nella scheda del browser, nelle informazioni e nei messaggi.
- Modificare i logo visualizzati nell’ambiente Web.
    
    Per maggiori informazioni, consulta [tsm customize](https://help.tableau.com/current/server-linux/it-it/cli_customize.htm).
- Impostare la lingua utilizzata per l’ambiente Web e le impostazioni locali per le viste. Consulta [Lingua e impostazioni locali per Tableau Server](https://help.tableau.com/current/server-linux/it-it/lang_intro.htm).
- Installare caratteri personalizzati su Tableau Server e computer client che si connettono a Tableau Server. Consulta [Usare caratteri personalizzati in Tableau Server](https://help.tableau.com/current/server-linux/it-it/customize_fonts.htm).
- Aggiungere una nota personalizzata alla pagina di accesso al server. L’impostazione Accedi consente di aggiungere testo. Puoi anche scegliere di aggiungere un URL per rendere il testo un collegamento. Questa nota verrà visualizzata anche se un utente riceve un errore di accesso.
    
    Le note personalizzate non vengono visualizzate in Tableau Mobile. Se Tableau Server è configurato con i [pool di identità](https://help.tableau.com/current/server-linux/it-it/identity_pools.htm), la nota relativa alla personalizzazione dell’accesso viene visualizzata sia nella pagina di destinazione di Tableau Server sotto tutte le opzioni di accesso sia nella pagina in cui gli utenti del pool iniziale (configurato per TSM) inseriscono nome utente e password.
    
    Per impostare una nota personalizzata, accedi a un sito su Tableau Server. Nel riquadro di navigazione a sinistra seleziona Gestisci tutti i siti dall’elenco a discesa dei siti. Seleziona Impostazioni e aggiungi un messaggio a Personalizzazione dell’accesso.
    
    Per maggiori informazioni, consulta [Impostazioni del server (Generale e Personalizzazione)](https://help.tableau.com/current/server-linux/it-it/maintenance_set.htm#SignInCustom).
- Aggiungi un messaggio personalizzato al banner di benvenuto nella home page, che verrà visualizzato da tutti gli utenti del server. Il messaggio personalizzato può contenere fino a 240 caratteri di testo e collegamenti ipertestuali, nonché un’interruzione di paragrafo. Gli amministratori possono anche disabilitare il banner di benvenuto predefinito di Tableau per il server.
    
    Per impostare un banner di benvenuto personalizzato, accedi a un sito su Tableau Server. Nel riquadro di navigazione a sinistra seleziona Gestisci tutti i siti dall’elenco a discesa dei siti. Seleziona Impostazioni, quindi passa alla pagina Personalizzazione.

Gli amministratori e i capi progetto possono inoltre aggiungere immagini per progetti nella vista miniature. Per maggiori informazioni, consulta [Aggiungere un’immagine di progetto](https://help.tableau.com/current/server-linux/it-it/custom_projectimage.htm).

## Altri articoli in questa sezione