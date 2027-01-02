---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9a1dc0da41ce6ab599fe37c06854601ba7b5671cd928dc5c3956213b58ea0d0a
title: Utilizzare un servizio KMS esterno per la gestione delle chiavi
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_external_kms.md
canonical_url: https://help.tableau.com/current/online/it-it/to_external_kms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d1206db4d93d95119b0ebd34a1c38ad8313c9ef30b441e6df6536beba9859cc3
description: Use an external KMS for extract encryption keys on Tableau Cloud.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Utilizzare un servizio KMS esterno per la gestione delle chiavi

Molte organizzazioni richiedono il controllo diretto sulle chiavi di crittografia che proteggono i loro dati aziendali critici.L’utilizzo di un servizio di gestione chiavi (KMS) esterno soddisfa questo requisito consentendo ai clienti di mantenere il controllo delle proprie chiavi di crittografia con un fornitore di gestione delle chiavi esterno attendibile.Grazie al controllo diretto sulle chiavi di crittografia, l’utilizzo di un servizio KMS esterno migliora significativamente le condizioni di sicurezza delle organizzazioni, in particolare di quelle che si preoccupano di evitare l’accesso non autorizzato a queste importantissime chiavi.

Inoltre, per molte organizzazioni la possibilità di controllare dall’esterno le proprie chiavi di crittografia è fondamentale per soddisfare vari requisiti normativi e di conformità.In più, il controllo diretto sulle chiavi di crittografia aiuta le organizzazioni a mantenere la sovranità sui dati, fattore importante se si considerano gli aspetti legali e geografici relativi all’archiviazione dei dati e il relativo accesso.

A partire da febbraio 2026, Tableau Cloud offre la gestione esterna delle chiavi esclusivamente tramite il servizio Amazon Web Services (AWS) KMS.

Nota: le funzionalità del servizio KMS esterno sono disponibili a partire dalla versione di Tableau Cloud rilasciata a febbraio 2026 se disponi di Tableau+, Tableau Enterprise o Advanced Management.Se a un certo punto non disponi più di Tableau+, Tableau Enterprise o Advanced Management, potrai continuare a lavorare con gli oggetti crittografati, ma non sarai in grado di gestire le chiavi.

## Funzionalità con supporto del servizio KMS esterno

Puoi utilizzare un servizio KMS esterno per archiviare le chiavi di crittografia per:

- Crittografia delle estrazioni
- Crittografia delle credenziali di accesso ai dati

Nota: per utilizzare un servizio KMS esterno per la crittografia delle credenziali di accesso ai dati, abilita prima il servizio KMS esterno per la crittografia delle estrazioni.

Tableau crittografa sia le estrazioni che le credenziali di accesso ai dati utilizzando l’algoritmo AES-GCM standard di Salesforce.

## Altri articoli in questa sezione