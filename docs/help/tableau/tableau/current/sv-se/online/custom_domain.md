---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0509f8a8b57e59790b3da738344762f3a88b26bd0638193e5363265747be937d
title: Använda en anpassad domän med Tableau Cloud
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/custom_domain.md
canonical_url: https://help.tableau.com/current/online/sv-se/custom_domain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a6512040fac0fafbd38e39f275c20f93117f9ed2c48391cdcb7a41eb65b67120
description: Use a custom domain to redirect traffic to your Tableau Cloud site, with TLS and SAML considerations.
---
[Hoppa till huvudinnehåll](#main-content)

# Använda en anpassad domän med Tableau Cloud

Du kan använda en anpassad domän för att omdirigera trafik till en Tableau Cloud\-plats. Med en anpassad domän kan du konfigurera en underdomän, till exempel `analytics.example.com`, för att bädda in och komma åt publicerat innehåll utan att exponera information om Tableau-platsen. Med en anpassad domän kan du dirigera användare till innehåll med hjälp av organisationens URL.

I det här avsnittet beskrivs hur du konfigurerar en anpassad domän i inställningarna för Tableau Cloud\-platsen. Information om hur du konfigurerar en anpassad domän med hjälp av Tableau REST API finns i [OpenAPI-slutpunkter i Tableau REST API](https://help.tableau.com/current/api/rest_api/en-us/REST/TAG/index.html#tag/Custom-Domain-Methods) (på engelska).

## Innan du börjar

Om du vill lägga till en anpassad domän i Tableau Cloudmåste du uppfylla följande krav för användare och TLS-certifikat.

### Krav för användare

- **Administratörsåtkomst till Tableau Cloud\-platsen.** Du måste ha administratörsbehörighet för den Tableau Cloud\-plats där du vill lägga till den anpassade domänen.
- **Administratörsbehörighet för den överordnade domänens DNS-konfiguration.** Du måste ha administratörsbehörighet för att lägga till CNAME-poster i den överordnade domänens DNS-konfiguration.
    
    En överordnad domän är den primära domänen i en DNS-hierarki. Den innehåller underordnade domäner eller underdomäner. Exempel: `example.com` är en överordnad domän, och underdomäner som `abc.example.com` och `xyz.example.com` ligger under den.

### Krav för TLS-certifikat

Skaffa ett giltigt TLS-certifikat med en kedjefil och en privat nyckel från en betrodd utfärdare (till exempel Verisign, Thawte, Comodo eller GoDaddy). Du kan inte använda ett internt certifikat som har utfärdats av din organisation.

Följ de här riktlinjerna och kraven när du skaffar ett TLS-certifikat för den anpassade domänen:

- **TLS-certifikat som inkluderar hela certifikatkedjan.** TLS-certifikatet måste innehålla den fullständiga certifikatkedjan i ordningen identitetscertifikat > mellanliggande certifikat > rotcertifikat.
- **Giltiga PEM-kodade x509-certifikat.** Alla certifikatfiler måste vara giltiga PEM-kodade X509-certifikat.
- **SHA-256 används som signeringsalgoritm.** Certifikatfiler måste använda SHA-2-signaturhashen (256 eller 512 bitar).
- **RSA används som krypteringsalgoritm.** Certifikatfiler måste använda RSA-krypteringsalgoritmen.
- **Eget namn som matchar den anpassade domänen.** Certifikatets egna namn (Common Name (CN)) måste matcha den anpassade domän som angetts på sidan Inställningar i Tableau Cloud. Tableau har inte stöd för jokerteckencertifikat, som `*.example.com`, och kontrollerar inte fältet för Subject Alternate Name (SAN).
- **Upphör att gälla inom 90 till 365 dagar.** Certifikatets utgångsdatum måste vara inom 90 till 365 dagar från utfärdandedatumet. Den maximala giltighetstiden för offentligt betrodda TLS-certifikat är 397 dagar, och då ingår standardperioden om 30 dagars respit från providern.
    
    **Obs**! När du lägger till eller ersätter ett certifikat måste det ha minst 88 dagars återstående giltighet räknat från uppladdningsdatumet.
- **Giltig RSA-fil med privat nyckel.** Förutom certifikatfilen måste du ladda upp en motsvarande TLS-certifikatnyckelfil. Nyckelfilen måste vara en giltig privat RSA-nyckel med filnamnstillägget `.key` och en bitlängd på minst 2 048 bitar.

### Exempel på PEM-kodad fil

Det här exemplet visar formatet för PEM-kodade certifikatfiler och privata nyckelfiler. Innehållet har förkortats i illustrativt syfte.

> [!IMPORTANT]
> 
> **Viktigt:** Certifikatkedjefilen måste börja med `-----BEGIN CERTIFICATE-----`. Inkludera inte heller kommentarer mellan avsnitten `-----END` och `-----BEGIN` i certifikatkedjefilen.

**Certifikatkedjefil**

\-----BEGIN CERTIFICATE-----
MIIGiTCCBHGgAwIBAgIIY5dpPr2gQjowDQYJKoZIhvcNAQENBQAwgYsxCzAJBgNV
...
A7jcIyoWtoPP1rZ3VjP4LIVVro8pce7MNtD9CzUYN8kQk1iftBKWjcCd20Km
-----END CERTIFICATE-----
-----BEGIN CERTIFICATE-----
MIIGqzCCBJOgAwIBAgIIYifB1rX/1pAwDQYJKoZIhvcNAQELBQAwgYUxCzAJBgNV
...
g+qyDLoAy/td0D8ha8SlWt5ee2cAF9Xu7Y9jNe21Ug==
-----END CERTIFICATE-----
-----BEGIN CERTIFICATE-----
MIIDpjCCAyugAwIBAgIQDTYMRISRziTtCzVA2HCg3TAKBggqhkjOPQQDAzBhMQsw
...
7LX35CV+ypuVTbKZkjATTvROgmL5AgTbsAg=
-----END CERTIFICATE-----

**Fil med privat nyckel**

\-----BEGIN PRIVATE KEY-----
MIIEpAIBAAKCAQEAgN9TePjxsgvjZ8QERQILf3YbofaBHGks5E3k9dRP0cx7sw1O
...
xpAh+dRkr0vjsj/ZnJyYfaUQDcV4wslFcn6eKoINEQrtBj40P1iqig==
-----END PRIVATE KEY-----

## Kompatibilitet med enkel inloggning med SAML (SSO)

Om Tableau Cloud-platsen använder SAML-autentisering måste du uppdatera konfigurationen för din identitetsprovider (IdP) efter att du lägger till en anpassad domän. Mer specifikt ska följande värden uppdateras hos din IdP så att de motsvarar platsens anpassade domän:

- Entitets-ID
- ACS-URL

Mer information om att konfigurera SAML-autentisering finns i [SAML](https://help.tableau.com/current/online/sv-se/saml.htm).

**Obs!** Från och med juni 2026 stöds anpassade domäner med [SCIM](https://help.tableau.com/current/online/sv-se/scim_config_online.htm)\-integrering.

## Kompatibilitet med anpassade OAuth-anslutningar

När du konfigurerar en ny OAuth-klient använder du den anpassade domänen som omdirigerings-URL. Om den anpassade domänen till exempel är `analytics.example.com` är omdirigeringsadressen `https://analytics.example.com/auth/add_oauth_token`. Befintliga arbetsböcker fortsätter att fungera som väntat, oberoende av den anpassade domänens konfiguration. Mer information om anpassade OAuth-klienter finns i [OAuth-anslutningar](https://help.tableau.com/current/online/sv-se/protected_auth.htm).

## Lägga till en anpassad domän på en plats

Om du vill lägga till en anpassad domän på en Tableau Cloud\-plats använder du stegen i följande avsnitt.

### Lägga till ett domännamn

1. Logga in på Tableau Cloud\-platsen som administratör och välj Inställningar.
2. Gå till fliken Allmänt och rulla till Anpassad domän.
3. Ange ett domännamn för platsen. Värdet måste vara en underdomän. Tableau har inte stöd för överordnade domäner, till exempel `example.com`,”, för den anpassade domänen.
4. Välj Spara.
    
    ![Ett gränssnitt för anpassad domänkonfiguration i tre steg som visar ett aktivt första steg för att lägga till ett domännamn.](/tableau/current/sv-se/online/sv-se/Img/custom_domain_add.png)

### Validera CNAME

1. Använd den Tableau-skapade domänen som visas i steg 1 för att skapa en CNAME-post i DNS-konfigurationen. Det här steget utförs utanför Tableau Cloud och kräver nätverksadministratörsåtkomst i organisationen. CNAME-verifieringen upphör att gälla 48 timmar efter att du lägger till den anpassade domänen, och då måste du starta om processen.
    
    > [!TIP]
    > 
    > **Tips:** Använd ett TTL-värde (Time to Live) på 30–60 minuter för CNAME-posten.
2. Markera kryssrutan för att bekräfta att du har skapat en CNAME-post från den valda anpassade domänen till Tableau CNAME i DNS-konfigurationen.
3. Välj Validera.
    
    ![Ett gränssnitt för anpassad domänkonfiguration som visar ett slutfört steg för att lägga till domännamn och ett aktivt CNAME-valideringssteg.](/tableau/current/sv-se/online/sv-se/Img/custom_domain_validate.png)

### Ladda upp TLS-certifikat och privat nyckel

1. Ladda upp de fullständiga filerna för certifikatkedjan och den privata nyckeln som är associerade med den anpassade domänen. Certifikatkedjan måste innehålla rotcertifikat, mellanliggande certifikat och slutanvändarcertifikat. Mer information om certifikatkrav finns i [Krav för TLS-certifikat](#TLS-certificate-requirements).
2. Välj Spara.
    
    ![Ett gränssnitt för anpassad domänkonfiguration som visar slutförda steg för att lägga till domännamn och CNAME-validering samt ett aktivt steg för uppladdning av TLS-certifikat.](/tableau/current/sv-se/online/sv-se/Img/custom_domain_upload_cert.png)

När filerna har laddats upp kan det ta upp till 60 minuter att provisionera domänen. Ett statusmeddelande visas medan provisioneringen pågår och försvinner när den anpassade domänen är tillgänglig.

![Ett gränssnitt för anpassade domäner som visar en banderoll för provisioneringsstatus och aktuell konfigurationsinformation.](/tableau/current/sv-se/online/sv-se/Img/custom_domain_provision.png)

## Det här kan du förvänta dig när du använder en anpassad domän

När du använder en anpassad domän tillämpas några ändringar i användargränssnittet.

- URL:en i adressfältet visar den anpassade domänen i stället för det Tableau Cloud\-datacenter som är värd för platsen. Den här skillnaden påverkar inte inloggningen, eftersom användarna fortfarande kan komma åt platsen från [https://online.tableau.com](https://online.tableau.com/).
- Länken till dialogrutan Dela och inbäddningskoden pekar på den anpassade domänen i stället för det Tableau Cloud\-datacenter som är värd för platsen. Det här händer eftersom dialogrutan fyller i fält med information från den aktuella URL:en. För innehåll som redan har delats eller bäddats in fortsätter URL:en att hänvisa till Tableau Cloud\-datacentret. Om du vill använda den anpassade domänen i stället måste du uppdatera tidigare länkar med hjälp av de nya värdena i dialogrutan Dela. Mer information om att dela Tableau-innehåll finns i [Dela webbinnehåll](https://help.tableau.com/current/pro/desktop/sv-se/shareworkbooks.htm) i hjälpen för Tableau Desktop.
- För användare som är medlemmar på flera platser är platsväljaren inte tillgänglig när de använder innehåll med en anpassad domän. Om du vill växla plats loggar du ut och autentiserar dig på önskad plats.

## Ersätta eller uppdatera TLS-certifikatet

Ersätt TLS-certifikatet och nyckelfilerna när deras utgångsdatum närmar sig eller när organisationen kräver det. Utgångsdatumet för ett certifikat visas i avsnittet Anpassad domän på sidan Inställningar.

Så här ersätter du TLS-certifikatet och filerna med privata nycklar:

1. Logga in på Tableau Cloud\-platsen som administratör och välj Inställningar.
2. Gå till fliken Allmänt och rulla till Anpassad domän.
3. Välj Ersätt certifikat och följ stegen under [Ladda upp TLS-certifikat](#upload-certificate-and-private-key). Det ersättande certifikatet måste ha minst 88 dagars återstående giltighetstid. Om certifikatets giltighetstid slutar inom 88 dagar räknat från uppladdningsdatumet kommer uppladdningen att misslyckas.
    
    ![Ett gränssnitt för anpassade domäner som visar en banderoll för provisioneringsstatus, aktuell konfigurationsinformation samt aktiva fält för uppladdning av certifikat och privat nyckel.](/tableau/current/sv-se/online/sv-se/Img/custom_domain_replace_update.png)

## Ta bort den anpassade domänen

När du tar bort en anpassad domän blir de URL:er som har använts för att dela och bädda in innehåll inte längre tillgängliga. Undvik brutna länkar genom att be användarna att uppdatera sina bokmärken och sitt inbäddade innehåll innan domänen tas bort. De uppdaterade URL:erna måste använda namnet på det Tableau Cloud\-datacenter som är värd för platsen. En lista över Tableau Cloud\-datacenter finns i [Salesforce Trust](https://status.salesforce.com/products/Tableau).

Så här tar du bort en anpassad domän från en plats:

1. Logga in på Tableau Cloud\-platsen som administratör och välj Inställningar.
2. Gå till fliken Allmänt och rulla till Anpassad domän.
3. Välj Ta bort domän > Ta bort.
    
    ![Ett gränssnitt för anpassade domäner som visar en bekräftelsedialogruta för åtgärden Ta bort domän.](/tableau/current/sv-se/online/sv-se/Img/custom_domain_remove.png)

## Felsökning

### Fördröjd DNS-spridning när en CNAME-post läggs till

Om du upplever en fördröjning när du lägger till CNAME-posten i DNS-konfigurationen ska du verifiera att CNAME speglar den väntade mappningen. Du kan använda kommandoradsverktyg som `dig` och `nslookup` för att kontrollera CNAME-mappningen.

### Certifikatfel

Om du behöver korrigera certifikatfel följer du anvisningarna på skärmen och kontrollerar att certifikatet uppfyller [kraven på TLS-certifikat](#TLS-certificate-requirements).