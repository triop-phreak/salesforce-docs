---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 88d81a2e56f2b597f59d0992481f3374d8ba86c30b4aba7afe09f73d31f91e19
title: "Steg 1: Aktivera Salesforce-organisationen"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/tableau-next/tableau_next_setup_guide_activate_salesforce.md
canonical_url: https://help.tableau.com/current/tableau-next/sv-se/tableau_next_setup_guide_activate_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 70fc27620132ff6d5238cd32d778c41e49c52fdae9493a05efead4fec824b665
description: "Step 1 of Tableau Next setup: activate your Salesforce org."
products:
  - Tableau Next
---
[Hoppa till huvudinnehåll](#main-content)

# Steg 1: Aktivera Salesforce-organisationen

> [!WARNING]
> 
> Data Cloud har bytt namn till Data 360 från och med den 14 oktober 2025. Under övergångstiden kan du se hänvisningar till Data Cloud i vårt program och i vår dokumentation. Även om namnet är nytt är funktionaliteten och innehållet oförändrat.

**Vem utför det här steget?** Salesforce-administratör

**Om det här steget:** Tableau Next och Data Cloud kräver en Salesforce-organisation som grund. En organisation är en Salesforce-driftsättning med en definierad uppsättning licensierade användare. Din organisation innehåller alla dina data och program. Alla förväntade Tableau Next\-användare måste finnas i denna Salesforce-organisation.

## Aktivera Salesforce-organisationen

**Varför:** En Salesforce-organisation är ett företags unika, virtuella utrymme på Salesforces molnplattform och innehåller alla Salesforce-data, appar och anpassningar. Det är ett centralt och säkert nav för företagets affärsverksamhet på Salesforce, inklusive Tableau Next, Data Cloud och Agentforce.

Så här går det till

När köpet har slutförts mejlar Salesforce en inbjudan till dig så att du kan aktivera den nya Salesforce-organisationen, om du inte redan har en. Aktiveringen provisionerar Salesforce-organisationen och slutför skapandet av Salesforce-organisationens användare.

Logga in på din organisation via länken i e-postmeddelandet med inloggningsinformation.

**Läs mer**: [Aktivera Salesforce-organisationen](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm#set-up-einstein-generative-ai-in-salesforce).

## Kontrollera att Data Cloud har provisionerats

**Varför:** Data Cloud är en förutsättning för Tableau Next. Data Cloud provisioneras automatiskt så fort en Data Cloud-licens läggs till i Salesforce-organisationen, utom när det gäller utvecklarorganisationer. Tableau-semantik är tillgängligt för Data Cloud-kunder och funktionerna finns i både Data Cloud och Tableau Next.

Så här går det till

1. Klicka på kugghjulsikonen ![En kugghjulsikon](/tableau/current/sv-se/tableau-next/sv-se/Img/sf_setup_gear.png) högst upp på valfri Salesforce-sida och välj Konfiguration.
2. Skriv Data Cloud i rutan Snabbsökning för att hitta Data Cloud-konfigurationen.
3. Om alternativet visas har du Data Cloud och Tableau-semantik.

**Obs!** Utvecklarorganisationer måste aktivera Data Cloud manuellt genom att välja Kom igång i Data Cloud-konfigurationen. Mer information finns i [Aktivera Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5) (på engelska).

## Lägga till användare i Salesforce-organisationen

**Varför:** Om du behöver lägga till fler användare utöver dig själv i Tableau Next måste du lägga till dem i Salesforce-organisationen. Användarna måste redan finnas i Salesforce innan du kan bevilja dem åtkomst till Data Cloud och Tableau Next. Det här steget lägger bara till användare i organisationen. Behörighetsuppsättningar för Tableau Next och Data Cloud beskrivs i steg 3.

Så här går det till

Lägg till användare i Salesforce-organisationen:

1. I rutan Snabbsökning i Konfiguration skriver du och väljer Användare.
2. Välj Ny användare om du vill lägga till en enda användare eller välj Lägg till flera användare.
3. Välj en användarlicens och en profil som ska associeras med de användare du skapar. Tableau Next\-användare måste ha minst användarlicensen Identity, men en annan licens kan också användas.
    
    ![Konfigurationssidan för att skapa en ny användare i Salesforce. Den innehåller ett antal fält och fältet ”Användarlicens” är markerat.](/tableau/current/sv-se/tableau-next/sv-se/Img/tabnext_setup_lic.png)
4. Välj Generera lösenord och meddela användarna via e-post för att skicka ett inloggningsnamn och ett tillfälligt lösenord till varje användare.
5. Spara arbetet.

Mer information om hur du lägger till Salesforce-användare finns i [Riktlinjer för att lägga till användare](https://help.salesforce.com/s/articleView?id=platform.users_adding_guidelines.htm&type=5), [Lägga till en enda användare](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5) och [Lägga till flera användare](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&type=5) (på engelska).

## Tilldela en användare behörighet som Data Cloud-arkitekt och Tableau Next\-administratör

**Varför:** Data Cloud-arkitekten kan aktivera och konfigurera Data Cloud. Arkitekten kan vara samma användare som Salesforce-administratören eller en annan användare. Om du är Salesforce-administratör (med en systemadministratörsprofil) behöver du inte någon standardbehörighetsuppsättning för Data Cloud för att komma åt Data Cloud-konfigurationen. Tableau Next\-administratören kan aktivera och konfigurera Tableau Next. Tableau Next\-administratören kan vara samma användare som Data Cloud-arkitekten (rekommenderas), Salesforce-administratören eller en annan användare.

Så här går det till

1. Tilldela behörigheterna som Data Cloud-arkitekt och Tableau Next\-administratör till den eller de användare som ska konfigurera Data Cloud och Tableau Next samt tilldela användarbehörigheter.
2. I rutan Snabbsökning i Konfiguration skriver du och väljer Användare.

![Rutan Konfiguration med alternativet ”Användare” markerat.](/tableau/current/sv-se/tableau-next/sv-se/Img/tabnext_setup_users.png)

4. Lägg till nya användare eller redigera en befintlig användare.
5. Välj en användare och klicka på Tilldelning av behörighetsuppsättningar.
6. Klicka på Redigera tilldelningar.  
    ![Fliken Tilldelning av behörighetsuppsättningar med knappen Redigera tilldelningar markerad.](/tableau/current/sv-se/tableau-next/sv-se/Img/tabnext_setup_editassign.png)
7. Välj behörighetsuppsättningen Data Cloud-arkitekt och klicka på Lägg till.
8. Välj behörighetsuppsättningen Tableau Next\-administratör och klicka på Lägg till.  
    ![Ett fönster med två listor: den vänstra sidan visar tillgängliga behörighetsuppsättningar och den högra sidan visar aktiverade behörighetsuppsättningar. Den högra sidan är markerad och innehåller behörighetsuppsättningarna för Data Cloud-arkitekten och Tableau Next-administratören.](/tableau/current/sv-se/tableau-next/sv-se/Img/tabnext_setup_permset.png)
9. Spara ändringarna.

Mer information om tillgängliga behörighetsuppsättningar för Tableau Next finns i [Tableau Next\-behörighetsuppsättningar och -licenser](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm) och [Tilldela en användare en behörighetsuppsättning för Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&type=5). Mer information om behörigheter för Data Cloud-arkitekter finns i [Standardbehörighetsuppsättningar för Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5) (på engelska).

## Du är klar!

Grattis! Du har nu en fungerande Salesforce-organisation med Data Cloud och Tableau-semantik samt en administratör för Tableau Next. Gå vidare till nästa steg för att konfigurera Data Cloud och aktivera Tableau Next.

_Fortsätt till_ [Steg 2: Konfigurera Data Cloud och aktivera Tableau Next](https://help.tableau.com/current/tableau-next/sv-se/tableau_next_setup_guide_configure_data_cloud.htm)

## Resurser

- [Vad händer när du köper Salesforce? (på engelska)](https://help.salesforce.com/s/articleView?id=xcloud.overview_when_you_buy.htm&type=5)
- [Licensieringsöversikt (på engelska)](https://help.salesforce.com/s/articleView?id=platform.users_licenses_overview.htm&type=5)
- [Visa och hantera användare (på engelska)](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm)
- [Standardbehörighetsuppsättningar för Data Cloud (på engelska)](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [Riktlinjer för att lägga till användare](https://help.salesforce.com/s/articleView?id=platform.users_adding_guidelines.htm&type=5), [Lägga till en enda användare](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5) och [Lägga till flera användare](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&type=5) (på engelska)
- [Aktivera Data Cloud (på engelska)](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5)
- [Aktivera Salesforce-organisationen](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm#set-up-einstein-generative-ai-in-salesforce)