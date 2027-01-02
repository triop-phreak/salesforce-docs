---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e3ffb25b13d471f05352e2978a4e3bc610fc8fc15dcdd6e41dbbafcea27b93d4
title: Sistema di gestione delle chiavi di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/security_kms.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/security_kms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 52445fe1544dce955ef51d9640b4b69d329bea1c1b1575e067e34f453785ef9e
description: Understand Key Management System (KMS) options for encryption at rest.
---
[Passa al contenuto principale](#main-content)

# Sistema di gestione delle chiavi di Tableau Server

Tableau Server dispone di tre opzioni del sistema di gestione delle chiavi (KMS) che consentono di abilitare la crittografia a riposo. Una è un’opzione locale disponibile con tutte le installazioni di Tableau Server. Due opzioni aggiuntive richiedono le funzionalità di Advanced Management, ma consentono di utilizzare un KMS diverso.

**Importante:** a partire dal 16 settembre 2024, Advanced Management non sarà più disponibile come opzione aggiuntiva indipendente. Le funzionalità di Advanced Management sono disponibili solo se tale componente è stato acquistato in precedenza oppure se si acquistano determinate edizioni in licenza: Tableau Enterprise, Tableau Cloud+ o Tableau+ Bundle (disponibile per Tableau Cloud) oppure Tableau Enterprise o Tableau Server+ (disponibile per Tableau Server).

A partire dalla versione 2019.3, Tableau Server ha aggiunto queste opzioni di KMS: 

- KMS locale disponibile con tutte le installazioni. È descritto di seguito.
- KMS basato su AWS, fornito come parte di Advanced Management. Per informazioni dettagliate, consulta [Sistema di gestione delle chiavi AWS](https://help.tableau.com/current/server-linux/it-it/security_kms_aws.htm).

A partire dalla versione 2021.1, Tableau Server ha aggiunto un’altra opzione di KMS: 

- KMS basato su Azure, fornito come parte di Advanced Management. Per informazioni dettagliate, consulta [Azure Key Vault](https://help.tableau.com/current/server-linux/it-it/security_kms_azure.htm).

## KMS locale di Tableau Server

Il KMS locale di Tableau Server utilizza la capacità di archiviazione segreta descritta in [Gestire i segreti del server](https://help.tableau.com/current/server-linux/it-it/security_secret_storage.htm) per crittografare e archiviare la chiave master dell’estrazione. In questo scenario, l’archivio delle chiavi Java funge da radice della gerarchia di chiavi. L’archivio delle chiavi Java viene installato con Tableau Server. L’accesso alla chiave master viene gestito da meccanismi di autorizzazione nativi del file system applicati dal sistema operativo. Nella configurazione predefinita, il KMS locale di Tableau Server viene utilizzato per le estrazioni crittografate. La gerarchia delle chiavi per il KMS locale e le estrazioni crittografate è illustrata qui:

![Schema che illustra il processo di crittografia dei dati con più chiavi di crittografia.](/tableau/current/it-it/server-linux/it-it/Img/security_kms_local_key_hierarchy.png)

## Risoluzione dei problemi di configurazione

### Configurazione multi-nodo errata

In una configurazione multi-nodo per AWS KMS, il comando `tsm security kms status` può riportare uno stato di integrità (OK) anche se un altro nodo del cluster non è configurato correttamente. Il controllo dello stato di KMS riporta solo gli eventi sul nodo in cui è in esecuzione il processo controller di amministrazione di Tableau Server e non sugli altri nodi nel cluster. Per impostazione predefinita, il processo controller di amministrazione di Tableau Server viene eseguito sul nodo iniziale nel cluster.

Pertanto, se un altro nodo è configurato in modo errato e impedisce a Tableau Server di accedere alla CMK di AWS, questi nodi potrebbero riportare stati di errore per vari servizi che non riusciranno ad avviarsi.

Se alcuni servizi non si avviano dopo aver impostato KMS in modalità AWS, esegui il seguente comando per tornare alla modalità locale: `tsm security kms set-mode local`.

## Rigenerare le chiavi RMK e MEK su Tableau Server

Per rigenerare la chiave master radice e le chiavi master di crittografia su Tableau Server, esegui il comando `[tsm security regenerate-internal-tokens](https://help.tableau.com/current/server-linux/it-it/cli_security_tsm.htm#regenerate-tokens)`.

## Altri articoli in questa sezione