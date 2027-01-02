---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4e63f19127f43dc2b2f3cf19d261f142e75f0d9cfae9d4a8766f695979d1f5fc
title: Google-autentisering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/security_auth_google.md
canonical_url: https://help.tableau.com/current/online/sv-se/security_auth_google.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a26f6b9833dc5c59a45ca3d47da6205bf84e511a9fd360671cbe500aba03c45f
description: Enable Google accounts for single sign-on to Tableau Cloud using OpenID Connect.
---
[Hoppa till huvudinnehåll](#main-content)

# Google-autentisering

Om er organisation använder Google kan du ställa in Tableau Cloud eller TCM på att använda Google-konton för enkel inloggning (SSO) med flerfaktorsautentisering (MFA) via OpenID Connect. Tableau har stöd för Google-autentisering som autentiseringstyp. När du aktiverar Google-autentisering skickas användarna till Googles inloggningssida för att ange sina inloggningsuppgifter, som lagras och hanteras av Google.

## Konfigurera autentiseringstyp

Om er organisation redan använder Google anger du Google som autentiseringstyp i Tableau Cloud eller TCM.

**För Tableau Cloud**

1. Logga in på Tableau Cloud som platsadministratör.
2. Välj Inställningar > Autentisering, klicka på knappen Ny konfiguration och välj Google i listrutan Autentisering.
    
    **Obs!** Om Google inte finns i listan över tillgängliga alternativ är Google-autentisering redan aktiverat för platsen.
3. Skriv ett namn på konfigurationen och klicka på Spara ändringar.
    
    ![](/tableau/current/sv-se/online/sv-se/Img/to_site_auth_google.png)
    
    **Obs!** Det går inte att byta namn på konfigurationer som skapats före januari 2025 (Tableau 2024.3).
4. Lägg till nya användare (eller uppdatera eventuella tidigare användare) så att de använder Google som konfigurerad autentiseringstyp.
    
    - Information om hur du lägger till användare finns i [Lägga till användare på en plats](https://help.tableau.com/current/online/sv-se/sites_addusers.htm).
    - Om du vill uppdatera en användares autentiseringsmetod läser du [Ange användarautentiseringstyp](https://help.tableau.com/current/online/sv-se/users_set_auth_type.htm).

**För TCM**

1. Logga in i TCM som molnadministratör.
2. Välj Inställningar > Autentisering och markera kryssrutan Aktivera ytterligare en autentiseringsmetod.
3. Välj Google i listrutan Autentisering.
4. Lägg till nya användare (eller uppdatera eventuella tidigare användare) så att de använder Google som konfigurerad autentiseringstyp.
    
    - Mer information om att lägga till användare finns i [Hantera användare med Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_users.htm).
    - Om du vill uppdatera en användares autentiseringsmetod läser du [Ange användarautentiseringstyp](https://help.tableau.com/current/online/sv-se/users_set_auth_type.htm).