---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d4b026e9948692a25ea1bedf49b720ca0323b9bbc3a6972894983951c5d1c6d
title: Lägga till användare på en plats
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/sites_addusers.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/sites_addusers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 80e8987c03d8a152f127a578fbe5ca9ac609fa6499ee00820c78d26a2ad15128
description: Add users to a Tableau Cloud site individually or via CSV import.
---
[Hoppa till huvudinnehåll](#main-content)

# Lägga till användare på en plats

Alla som behöver åtkomst till Tableau Server – oavsett om de vill bläddra i, publicera, redigera innehåll eller administrera platsen – måste läggas till som användare. Administratörer har följande alternativ för att lägga till användare:

- Lägg till ett lokalt användarkonto eller ett användarkonto från Active Directory, som beskrivs längre ned i den här artikeln.
    
    Du kan också lägga till användare genom att importera en Active Directory-grupp. Läs mer i [Skapa grupper via Active Directory](https://help.tableau.com/current/server-linux/sv-se/groups_create_ad.htm).
    
    För Tableau Server på Linux konfigureras och hanteras all kommunikation med externa kataloger med ett LDAP-identitetsregister. Tableau Server konfigurerad med LDAP-identitetsregister motsvarar Active Directory när det gäller synkronisering av användare och grupper. Funktioner för Active Directory-synkronisering i Tableau Server fungerar smidigt med korrekt konfigurerade LDAP-lösningar.
- [Importera användare](https://help.tableau.com/current/server-linux/sv-se/users_import.htm) via en CSV-fil som du skapar med [Riktlinjer för import av CSV-fil](https://help.tableau.com/current/server-linux/sv-se/csvguidelines.htm).

## Platsadministratörens åtkomst till användarhanteringssystemet

Som standard kan platsadministratörer lägga till och ta bort användare på en plats. På platsens sida med inställningar kan serveradministratörer återkalla den behörigheten, så att endast serveradministratörer kan hantera platsens användare.

> [!TIP]
> 
> **Tips**: Administratörsprofiler ger användare som inte är administratörer specifika behörigheter för användar- och grupphantering, utan att öka deras innehållsåtkomst.

En platsadministratör kan endast redigera ett befintligt lokalt användarkonto om administratören har åtkomst till alla platser som användaren är medlem på. Om Användare1 till exempel är medlem på platserna A och B kan någon som bara är administratör för plats B inte redigera det fullständiga namnet för Användare1 eller återställa dennes lösenord.

**Obs!** När lokal autentisering används, och om platsadministratören kan lägga till och ta bort användare, så kan denne också se om ett användarnamn har konfigurerats som en användare på någon Tableau Server-plats.

## Lägga till lokala användare på en plats

1. Logga in på Tableau Server som administratör och välj vid behov platsen.
2. Välj Användare. Klicka på Lägg till användare på sidan Användare och klicka sedan på Skapa ny användare.
    
    ![En dialogruta med alternativ för att lägga till nya användare eller importera användare från en CSV-fil.](/tableau/current/sv-se/server-linux/sv-se/Img/users1_local.png)
3. Ange ett användarnamn. Vid lokal autentisering är det bästa sättet att undvika namnkonflikter att använda en e-postadress som användarnamn (till exempel _lrodriguez@example.com_ istället för _lrodriguez_).
    
    ![Formuläret Ny användare för att skapa ett konto.](/tableau/current/sv-se/server-linux/sv-se/Img/users2_local.png)
    
    Användarnamn är inte skiftlägeskänsliga. Bland tecken som inte tillåts i användarnamn ingår semikolon (;) och kolon (:).
    
    Ange även information i följande fält:
    
    - Visningsnamn – ange ett visningsnamn för användaren (t.ex. _Laura Rodriguez_).
    - Lösenord – ange ett lösenord för användaren.
    - Bekräfta lösenord – skriv lösenordet på nytt.
    - E-post – detta är valfritt och kan läggas till senare i användarprofilinställningarna.
4. Välj en platsroll.
    
    Information om definitioner för platsroller finns i [Ställa in användarnas platsroller](https://help.tableau.com/current/server-linux/sv-se/users_site_roles.htm).
5. Klicka på Skapa användare.

## Lägga till Active Directory-användare på en plats

Innan du lägger till användare på en plats måste du se till att läsa igenom [Användarhantering i driftsättningar med externa identitetsregister](https://help.tableau.com/current/server-linux/sv-se/users_manage_ad.htm) för att förstå hur flera domäner, domännamn, NetBIOS och Active Directory-användarnamnsformat påverkar användarhanteringen i Tableau.

1. Klicka på Användare på platsen, klicka sedan på Lägg till användare och därefter på Active Directory-användare.
    
    ![En dialogruta för att välja hur användare ska läggas till för platsen.](/tableau/current/sv-se/server-linux/sv-se/Img/users_site_add_AD.png)
2. Ange ett eller flera användarnamn (separerade med semikolon).
    
    Till exempel, _tdahlgren; jjohansson; hnilsson_
    
    Om du lägger till en användare som kommer från samma Active Directory-domän som servern körs på kan du skriva in AD-användarnamnet utan domänen. Serverdomänen antas.
    
    **Obs!** Ange inte användarens fullständiga namn i det här fältet. Det kan orsaka fel under importen.
3. Välj en platsroll.
    
    Information om definitioner för platsroller finns i [Ställa in användarnas platsroller](https://help.tableau.com/current/server-linux/sv-se/users_site_roles.htm).
4. Klicka på Importera användare.

## Ta bort lokala användare

1. Logga in på Tableau Server som administratör, välj platsen och öppna sidan Användare.
2. Markera kryssrutorna bredvid användarnamnen och välj Ta bort på menyn Åtgärder.
    
    Om en användare endast är medlem på den aktuella platsen och inte äger något innehåll tas användaren bort från servern.
    
    Om en användare som du tar bort från den aktuella platsen är medlem på andra platser på servern förblir deras status oförändrad på dessa platser.

## Relaterad information

- Du kan också [Lägga till användare på Tableau Server](https://help.tableau.com/current/server-linux/sv-se/users_add.htm) utan att vara ansluten till platsen.
- Om du uppgraderar Tableau Server till version 2018.1 eller senare från versioner som är äldre än 2018.1, utan att aktivera användarbaserade licenser, påverkar detta användare som tilldelats platsrollen Viewer (Visare) i serverversioner som är äldre än 2018.1.
    
    Mer information finns i avsnittet ”Användarbaserade licenser” i [Licensieringsöversikt](https://help.tableau.com/current/server-linux/sv-se/license_server_overview.htm#User-based) och i [Ställa in användarnas platsroller](https://help.tableau.com/current/server-linux/sv-se/users_site_roles.htm).