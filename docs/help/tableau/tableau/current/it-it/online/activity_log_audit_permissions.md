---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3fac7812bd5c0bf44c0f270244b34dd9bccb7864a46f3f7bb11c5b79ac24a0b2
title: Controllo delle autorizzazioni utilizzando il log attività
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/activity_log_audit_permissions.md
canonical_url: https://help.tableau.com/current/online/it-it/activity_log_audit_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 92d58eba19dd871cc821634b8fe3afe6037a92468ebee525de19fd34895c99c6
description: Audit which users changed content permissions and access controls using Activity Log events.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Controllo delle autorizzazioni utilizzando il log attività

Il controllo delle autorizzazioni consente agli amministratori di sistema di monitorare quali utenti hanno modificato i controlli di accesso ai contenuti di Tableau.Esistono due modi per modificare il controllo degli accessi: modifiche _esplicite_ (modifica delle funzionalità di autorizzazione su un progetto o elemento di contenuto) e modifiche _effettive_ (modifica dei ruoli del sito dell’utente, l’appartenenza al gruppo, lo spostamento del contenuto e così via).Tutte queste modifiche vengono registrate, in modo che gli amministratori possano verificare che i controlli di sicurezza e di accesso vengono mantenuti.

Per maggiori informazioni su come vengono valutate le regole delle autorizzazioni di Tableau, consulta [Autorizzazioni effettive](https://help.tableau.com/current/online/it-it/permission_effective.htm).

## Formato del log

A ogni azione che modifica l’accesso di un utente o di un gruppo al contenuto viene assegnata una voce di registro.Ogni voce di log è strutturata in un formato JSON, con chiavi specifiche che rappresentano parti diverse dell’informazione.Una voce di log contiene due parti:

- Metadati: includono informazioni su quando e dove si è verificata l’azione, nonché su quale utente ha eseguito l’azione.
- Azione: contiene informazioni sulla parte di contenuto in cui sono state modificate le autorizzazioni, quali funzionalità sono state modificate e in base a quali valori sono state modificate le funzionalità.

**Nota:** il log attività registra le modifiche apportate tramite l’interfaccia utente della finestra di dialogo Autorizzazioni e l’API REST.Per maggiori informazioni sui metodi API, consulta [Metodi delle autorizzazioni](https://help.tableau.com/current/api/rest_api/it-it/REST/rest_api_ref_permissions.htm).

Le voci del log attività non sono formattate e le chiavi non sono ordinate in un ordine particolare nei registri.Durante il controllo delle autorizzazioni, puoi combinare i dati del log attività con altre origini dati, ad esempio [Admin Insights](https://help.tableau.com/current/online/it-it/adminview_insights.htm), per collegare gli ID ai nomi e rendere gli eventi più facili da interpretare.

### Esempio

Di seguito è riportato un esempio di voce di log che mostra che un gruppo è stato autorizzato a connettersi a un’origine dati.

{  
"actorUserId": 39872,  
"actorUserLuid": "4e6b42bf-9040-4e60-b326-1c56a4fb96f8",  
"authorizableType": "DATASOURCE",  
"capabilityId": 32,  
"capabilityValue": "connect",  
"contentId": 2099835,  
"contentName": "Superstore ExtractNeal3",  
"eventTime": "2023-01-31T22:44:23.650058Z",  
"granteeId": 22,  
"granteeLuid": "dae0717a-d524-436d-b469-fadeaa22a5dd",  
"granteeType": "Group",  
"granteeValue": "GROUP\_ALLOW",  
"initiatingUserId": 39872,  
"initiatingUserLuid": "4e6b42bf-9040-4e60-b326-1c56a4fb96f8",  
"isError": false,  
"eventCategory": "security",  
"eventType": "set\_permissions",  
"eventVersion": "1.0",  
"permissionType": "explicit",  
"siteLuid": "b45e272d-10c7-49d5-9037-e53ce47dbf4e"  
}

La voce di log acquisisce informazioni essenziali sull’evento, tra cui:

- `eventType` mostra che si è verificato un evento di impostazione delle autorizzazioni
- `permissionType` mostra una modifica esplicita alle autorizzazioni
- `contentId` mostra l’ID del contenuto che è stato modificato
- `authorizableType` mostra il tipo di contenuto, in questo caso un’origine dati
- `capabilityValue` mostra la funzionalità che è stata modificata
- `granteeId` mostra il beneficiario interessato
- `actorUserId` mostra ID dell’utente che ha apportato la modifica
- `eventTime` mostra la data e l’ora della modifica

## Eventi

Le voci di log contengono vari tipi di eventi per le modifiche delle autorizzazioni, ad esempio `content_owner_change` quando cambia il proprietario del contenuto o `set_permissions` quando viene creata o aggiornata una regola di autorizzazione.Azioni diverse producono eventi diversi.Per maggiori informazioni sui tipi di evento, gli attributi e quando vengono registrati, consulta [Informazioni di riferimento sui tipi di eventi sito del log attività](https://help.tableau.com/current/online/it-it/activity_log_schema.htm).