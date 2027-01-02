---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8a26264869b07580f5758a4b57c42c40049ead60f9d5ab321e44ae3bbde86ab
title: Migrera från kundhanterade krypteringsnycklar till en extern nyckelhanteringstjänst
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/to_external_kms_migrate.md
canonical_url: https://help.tableau.com/current/online/sv-se/to_external_kms_migrate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08d4d0e60ed3dd995e2bb8ed96b0264597b7d44cc65a15387ccd0ee9b6286f25
description: Obs! Bytet från kundhanterade krypteringsnycklar till en extern nyckelhanteringstjänst är permanent och du kan inte ångra det
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Migrera från kundhanterade krypteringsnycklar till en extern nyckelhanteringstjänst

> [!WARNING]
> 
> **Obs!** Bytet från kundhanterade krypteringsnycklar till en extern nyckelhanteringstjänst är permanent och du kan inte ångra det.Mer information om hur du använder en extern nyckelhanteringstjänst finns i [Använda en extern nyckelhanteringstjänst (KMS) för nyckelhantering](https://help.tableau.com/current/online/sv-se/to_external_kms.htm).

Bytet från kundhanterade krypteringsnycklar (som använder Salesforce KMS) till en extern nyckelhanteringstjänst är enkelt, men det är permanent och du kan inte ångra det.Efter ändringen hanterar du nycklarna i den externa nyckelhanteringstjänsten i stället för i Salesforces KMS.Se till att du förstår hur du använder grundläggande nyckelfunktioner i den externa nyckelhanteringstjänsten innan du migrerar från kundhanterade krypteringsnycklar.

Efter migreringen skriver den nyckel som härletts från den externa nyckelhanteringstjänsten nya extrakt.Salesforce KMS-nyckeln fortsätter att läsa extrakt som den har skrivit tills extrakten uppdateras med nyckeln från den externa nyckelhanteringstjänsten.

Mer information om kundhanterade krypteringsnycklar och Salesforce KMS finns i [Kundhanterade krypteringsnycklar](https://help.tableau.com/current/online/sv-se/to_customer_managed_encryption_keys.htm).

Så här migrerar du från kundhanterade krypteringsnycklar till en extern nyckelhanteringstjänst:

1. Logga in på Tableau Cloud-platsen.
2. Välj Inställningar i den vänstra navigeringsrutan.
3. Välj fliken Säkerhet.
4. I avsnittet Extraktkryptering ändrar du valet från Använd Salesforce KMS till Använd en extern nyckelhanteringstjänst.
5. Läs varningen och välj sedan Växla till extern nyckelhanteringstjänst.