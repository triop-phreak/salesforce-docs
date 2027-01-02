---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 05b47031788508b666d1475f4dbcdfe5180f5be6e323a9361da91b23fb36718b
title: Verifiera registerbehörigheter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/runas_confirm_modify.md
canonical_url: https://help.tableau.com/current/server/sv-se/runas_confirm_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6774ff9ec250513d5b12092ecbeb6d153d4575983226d4f6d5c2621ddd2a6cd1
description: Verify and set registry permissions for the Run As service account.
---
[Hoppa till huvudinnehåll](#main-content)

# Verifiera registerbehörigheter

Kontot som Tableau Server\-tjänsten körs under behöver behörighet för att den lokala datorns register.

I ett kluster med flera noder beviljas registerbehörigheterna endast på TSM-noden i klustret.

När du uppdaterar Kör som tjänst-kontot konfigurerar TSM registerbehörigheterna på Tableau-datorn för det konto som du anger. Det är osannolikt att du kommer att behöva tillämpa dessa behörigheter manuellt.

Kontrollera att Kör som tjänst-kontot har beviljats behörigheter till registergrenen `HKEY_LOCAL_MACHINE\Software\Tableau` Om kontot som du har angett som Kör som tjänst-konto är medlem i den lokala administrativa gruppen eller en medlem av säkerhetsgruppen Domänadministratörer visas inte kontot på sidan Behörigheter.

## Behörigheter

TSM ger läsbehörighet och följande särskilda behörigheter till dessa grenar:

- Query Value
- Set Value
- Create Subkey
- Enumerate Subkeys
- Notify
- Write DAC
- Write Owner
- Read Control

Visa eller redigera behörigheter i registerkataloger:

1. Öppna Registereditorn genom att skriva in `regedit` i Windows Kör, och sedan klicka på **OK**.
2. Navigera i registereditorn till katalogen där du vill visa eller redigera behörigheter. Högerklicka på katalogen och klicka sedan på **Behörigheter...**.
3. Välj Kör som tjänst-kontot från fliken Säkerhet under Behörigheter och klicka sedan på **Avancerat**.  
    Om du lägger till ditt Kör som tjänst-konto så klicka på **Lägg till** och följ Windows-processen för att lägga till ett användarkonto på fliken Säkerhet. När du har lagt till kontot, så välj Kör som tjänst-kontot och klicka sedan på **Avancerat**
4. Välj Kör som tjänst-kontot på fliken Behörigheter under Avancerade säkerhetsinställningar och klicka sedan på **Redigera**.
5. Verifiera att **Läsbehörigheter** och **Särskilda behörigheter** har valts under Grundläggande behörigheter för behörighetsposten. Bekräfta att **Tillämpa endast dessa behörigheter på objekt och/eller behållare inom denna behållare** inte har markerats.
6. Klicka på **Visa avancerade behörigheter** om du vill visa eller redigera särskilda behörigheter.
7. Verifiera under Avancerade behörigheter att behörigheterna som nämns i början av detta ämne är valda. Bekräfta att **Tillämpa endast dessa behörigheter på objekt och/eller behållare inom denna behållare** inte har markerats.
8. Om du har angett nya behörigheter så avslutar du genom att klicka upprepade gånger på **OK** i de efterföljande fönstren. Om du har kontrollerat behörigheter men inte redigerat någonting så stäng alla fönster genom att klicka på **Avbryt**.