---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d9c546c16c1afdd171a69e53ab38b8097cdc0d559038854aba43338075fca0f
title: Migrera från kundhanterade krypteringsnycklar till en extern nyckelhanteringstjänst
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/online/to_external_kms_migrate.md
canonical_url: https://help.tableau.com/v0.0/online/sv-se/to_external_kms_migrate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd6c5753b47a9ba158faa214a4f28dda705d4c17bb9d04179a9c7f2335839b06
description: Obs! Bytet från kundhanterade krypteringsnycklar till en extern nyckelhanteringstjänst är permanent och du kan inte ångra det
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Migrera från kundhanterade krypteringsnycklar till en extern nyckelhanteringstjänst

> [!WARNING]
> 
> **Obs!** Bytet från kundhanterade krypteringsnycklar till en extern nyckelhanteringstjänst är permanent och du kan inte ångra det.Mer information om hur du använder en extern nyckelhanteringstjänst finns i [Använda en extern nyckelhanteringstjänst (KMS) för nyckelhantering](https://help.tableau.com/v0.0/online/sv-se/to_external_kms.htm).

Bytet från kundhanterade krypteringsnycklar (som använder Salesforce KMS) till en extern nyckelhanteringstjänst är enkelt, men det är permanent och du kan inte ångra det.Efter ändringen hanterar du nycklarna i den externa nyckelhanteringstjänsten i stället för i Salesforces KMS.Se till att du förstår hur du använder grundläggande nyckelfunktioner i den externa nyckelhanteringstjänsten innan du migrerar från kundhanterade krypteringsnycklar.

Efter migreringen skriver den nyckel som härletts från den externa nyckelhanteringstjänsten nya extrakt.Salesforce KMS-nyckeln fortsätter att läsa extrakt som den har skrivit tills extrakten uppdateras med nyckeln från den externa nyckelhanteringstjänsten.

Mer information om kundhanterade krypteringsnycklar och Salesforce KMS finns i [Kundhanterade krypteringsnycklar](https://help.tableau.com/v0.0/online/sv-se/to_customer_managed_encryption_keys.htm).

Så här migrerar du från kundhanterade krypteringsnycklar till en extern nyckelhanteringstjänst:

1. Logga in på Tableau Cloud-platsen.
2. Välj Inställningar i den vänstra navigeringsrutan.
3. Välj fliken Säkerhet.
4. I avsnittet Extraktkryptering ändrar du valet från Använd Salesforce KMS till Använd en extern nyckelhanteringstjänst.
5. Läs varningen och välj sedan Växla till extern nyckelhanteringstjänst.