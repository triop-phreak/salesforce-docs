---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b9ac2a53ca787618161e0a835f04af52b9d7d6e0f64ad7a30bc4c7c8a32c041
title: Eseguire la migrazione da chiavi di crittografia gestite dal cliente a un servizio KMS esterno
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/online/to_external_kms_migrate.md
canonical_url: https://help.tableau.com/v0.0/online/it-it/to_external_kms_migrate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c515fcacf1b393887d79c76dabf4ed9aeb0b4798318399b3800e1f953611a62
description: "Nota: il passaggio da chiavi di crittografia gestite dal cliente a un servizio di gestione chiavi (KMS) esterno è un’operazione permanente e non annullabile"
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Eseguire la migrazione da chiavi di crittografia gestite dal cliente a un servizio KMS esterno

> [!WARNING]
> 
> **Nota:** il passaggio da chiavi di crittografia gestite dal cliente a un servizio di gestione chiavi (KMS) esterno è un’operazione permanente e non annullabile.Per maggiori informazioni sull’utilizzo di un servizio KMS esterno, consulta [Utilizzare un servizio KMS esterno per la gestione delle chiavi](https://help.tableau.com/v0.0/online/it-it/to_external_kms.htm).

La migrazione dalle chiavi di crittografia gestite dal cliente (che utilizzano il servizio Salesforce KMS) a un servizio KMS esterno è un’operazione semplice, ma permanente e non annullabile.Dopo la modifica, gestirai le tue chiavi nel servizio KMS esterno anziché nel servizio Salesforce KMS.Assicurati di aver compreso come eseguire le funzioni chiave di base nel servizio KMS esterno prima di eseguire la migrazione dalle chiavi di crittografia gestite dal cliente a un servizio KMS esterno.

Dopo la migrazione, le nuove estrazioni verranno scritte tramite la chiave derivata dal servizio KMS esterno.La chiave del servizio Salesforce KMS continuerà a leggere le estrazioni scritte tramite essa finché queste ultime non verranno aggiornate con la chiave basata sul servizio KMS esterno.

Per maggiori informazioni sulle chiavi di crittografia gestite dal cliente e sul servizio Salesforce KMS, consulta [Chiavi di crittografia gestite dal cliente](https://help.tableau.com/v0.0/online/it-it/to_customer_managed_encryption_keys.htm).

Per eseguire la migrazione dalle chiavi di crittografia gestite dal cliente a un servizio KMS esterno:

1. Accedi al sito Tableau Cloud.
2. Seleziona Impostazioni nel riquadro di navigazione a sinistra.
3. Seleziona la scheda Sicurezza.
4. Nella sezione Crittografia dell’estrazione, modifica la selezione da Utilizza Salesforce KMS a Utilizza un servizio KMS esterno.
5. Leggi l’avviso, quindi seleziona Passa a un servizio KMS esterno.