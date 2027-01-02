---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2fc5d36a459b956420392db9ce56001d37a2abced14ef7ce0f552313ee18550
title: Impostazioni di sicurezza per l’app Tableau Mobile
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/mobile_security_settings-admin.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/mobile_security_settings-admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 76f87bf672655dbefa7d844636b1590dbfd41d7b9bbffdab3aaa6e4833d98c1e
description: Configure Tableau Mobile app security settings for a Tableau Cloud site.
---
[Passa al contenuto principale](#main-content)

# Impostazioni di sicurezza per l’app Tableau Mobile

Modifica i criteri di sicurezza Tableau Server per l'app Tableau Mobile. Questi criteri aiutano a proteggere i tuoi dati verificando se i dispositivi mobili sono compromessi e limitando determinate interazioni con l’app Tableau Mobile.

I criteri si applicano solo alla versione standard di Tableau Mobile, non alle versioni MAM dell’app. Se hai distribuito un’app MAM, utilizza il file specifico per Tableau Mobile, oltre alle impostazioni del tuo sistema MAM, per proteggere l’app.

## Impostazioni di sicurezza

Configura le impostazioni di sicurezza per Tableau Mobile nella pagina delle impostazioni del sito per Tableau Server o utilizzando l’API REST. Per maggiori informazioni sull’API REST, consulta la [documentazione di riferimento sulle impostazioni di Mobile](https://help.tableau.com/current/api/rest_api/it-it/REST/rest_api_ref_mobile_settings.htm) nella Guida dell’API REST di Tableau.

Per accedere alla pagina Impostazioni del sito:

1. Accedi al tuo sito Tableau Server come amministratore.
2. Dal riquadro di navigazione seleziona Esplora.
3. Seleziona la scheda Mobile.

A partire da sono disponibili le impostazioni di Server 2023.1 relative alla sicurezza dei dispositivi mobili.

Queste impostazioni includono il rilevamento delle seguenti condizioni:

- Rilevamento di jailbreak
    
    Questa impostazione è abilitata per impostazione predefinita a livello critico e rileva se l’app è in esecuzione su un dispositivo sottoposto a jailbreak o rooted.
- Rilevamento malware (solo dispositivi Android)
    
    Questa impostazione è abilitata per impostazione predefinita a livello critico e rileva se il dispositivo presenta malware.
    
    > [!IMPORTANT]
    > 
    > Nel mese di settembre 2025, Tableau Mobile ha interrotto il supporto per l'impostazione di rilevamento del malware. L'impostazione per il rilevamento del malware è stata rimossa dalla pagina delle impostazioni di Tableau Cloud a settembre 2025 e dalla pagina delle impostazioni di Tableau Server in Tableau Server versione 2025.2.3. Qualsiasi configurazione dell’impostazione per il rilevamento del malware in versioni precedenti di Tableau Server non ha alcun effetto sull’app Tableau Mobile.
- N. massimo di giorni offline senza aggiornare il criterio
    
    Questa impostazione è abilitata per impostazione predefinita sul livello Critico con un valore massimo predefinito di 14 giorni. Determina se l’app può essere utilizzata su un dispositivo che è rimasto offline (e quindi senza aggiornamento dei criteri) più a lungo del tempo massimo configurato.
- Impedisci il debug
    
    Questa impostazione è attiva per impostazione predefinita e non può essere disattivata. Rileva se al dispositivo è collegato un debugger.
- Condivisione schermo e screenshot (solo dispositivi Android)
    
    Questa impostazione è abilitata per impostazione predefinita e determina se un utente dell’app Tableau Mobile può condividere screenshot o utilizzare la condivisione dello schermo con l’app.

È possibile modificare il livello di gravità per l’impostazione Rilevamento jailbreak:

- **Avviso**: applica il criterio e, se non riesce, mostra un messaggio di blocco che può essere ignorato.
- **Errore**: applica il criterio e, in caso di errore, mostra un messaggio di blocco finché il problema non viene risolto.
- **Critico**: applica il criterio e, se non riesce, mostra un messaggio di blocco e l’app decide come gestire la sessione di disconnessione/eliminazione tramite i provider. Questa è la modalità predefinita.