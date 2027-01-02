---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27a18aff7b37d55e116f27dccc900bb1624748434330afb59a4f69e096b5736a
title: Ange användarautentiseringstyp
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/users_set_auth_type.md
canonical_url: https://help.tableau.com/current/online/sv-se/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cedf73f44be8b376292ec84af9be2b66236e9f29fe23f20b5ec96a3858b8cd6a
description: Set the authentication method for users on a Tableau Cloud site.
---
[Hoppa till huvudinnehåll](#main-content)

# Ange användarautentiseringstyp

På en Google-, OIDC-, Salesforce- eller SAML-aktiverad platseller Tableau Cloud Manager (TCM)-klient, en plats eller ett moln kan administratörer ställa in användarnas autentiseringsmetod. Till exempel vilka användare som kan komma åt Tableau Cloud eller TCM med sina uppgifter för enkel inloggning.

Du kan tilldela autentiseringsmetod när du lägger till användare i Tableau Cloud och när som helst efteråt.

**För Tableau Cloud**

1. Välj **Användare** när du har loggat in på platsen Tableau Cloud.
2. På sidan markerar du kryssrutorna bredvid de användare som du vill tilldela en autentiseringstyp.
3. På menyn Åtgärder väljer du Autentisering.
    
    ![En åtgärdsmeny med alternativet för autentisering.](/tableau/current/sv-se/online/sv-se/Img/users_set_authentication.png)
4. I dialogrutan Autentisering väljer du autentiseringsmetod eller Tableau-inloggning med flerfaktorsautentisering.

**För TCM**

1. Välj **Användare** när du har loggat in i TCM.
2. På sidan Användare väljer du filterikonen till vänster på sidan och markerar kryssrutan Visa endast molnadministratörer.
3. Markera kryssrutor bredvid de användare som du vill tilldela en autentiseringstyp eller vars autentiseringstyp du vill ändra.
4. I menyn Åtgärder väljer du Platsmedlemskap.
5. I dialogrutan Platsmedlemskap väljer du autentiseringsmetod eller Tableau-inloggning med flerfaktorsautentisering i listrutan Autentisering för Tableau Cloud Manager.

## Anmärkningar

- Om autentiseringen för platsen ändras i Tableau Cloud kommer en varningssymbol att visas i kolumnen Autentisering på sidan Användare när en användare tilldelas den autentiseringsmetoden. Från och med januari 2025 (Tableau 2024.3): Om en användare tilldelas en autentiseringsmetod vars konfiguration har tagits bort kommer ”Odefinierad” att visas i kolumnen Autentisering för den användaren.
    
    **Obs!** ”Odefinierad” kommer även att visas om attributet `authSetting` användes istället för attributet `idpConfigurationId` när du tilldelade en autentiseringsmetod till en användare med Tableau REST API. Mer information finns i avsnitten om metoderna [Add User to Site](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_users_and_groups.htm#add_user_to_site) och [Update User](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_users_and_groups.htm#update_user) i Tableau REST API-hjälpen (på engelska).
- Om du ändrar användarnas autentisering till från Tableau-inloggning med flerfaktorsautentisering till Google kommer de vid nästa inloggningstillfälle att dirigeras till din identitetsproviders webbplats för att ange sina inloggningsuppgifter.
- Om användare loggar in med sina externa inloggningsuppgifter för identitetsprovidern och du ändrar deras autentiseringstyp till Tableau med flerfaktorsautentisering, får de ett e-postmeddelande från Tableau med instruktioner om hur de skapar nya inloggningsuppgifter för Tableau om de inte har några befintliga inloggningsuppgifter för Tableau med flerfaktorsautentisering.
- Tableau rekommenderar att du tilldelar ett plats- eller molnadministratörskonto som alltid är konfigurerat för autentisering via Tableau-inloggning med flerfaktorsautentisering. Om det skulle uppstå något problem med identitetsprovidern säkerställer ett dedikerat Tableau-konto att du alltid har tillgång till platsen eller klienten.
- Mer information om autentiseringsalternativen för Tableau-inloggning med flerfaktorsautentisering finns i [Flerfaktorsautentisering och Tableau Cloud](https://help.tableau.com/current/online/sv-se/to_security_mfa.htm).