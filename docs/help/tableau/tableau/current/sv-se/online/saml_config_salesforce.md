---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4ffdd640cc94a14e662946173a46a82baf2657e9dbb672f6411d8019284bbe79
title: Konfigurera SAML med Salesforce
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/saml_config_salesforce.md
canonical_url: https://help.tableau.com/current/online/sv-se/saml_config_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 83b84e590123cf0acbb02f5a2232a45e6b0559f2f390fceb45f71b5d874d7c9b
description: Configure Salesforce as a SAML identity provider for Tableau Cloud or TCM.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera SAML med Salesforce

Om du har konfigurerat Salesforce som leverantör av din SAML-identitet (IdP) kan du använda informationen i det här avsnittet tillsammans med Salesforce-dokumentationen för att lägga till Tableau Cloud eller Tableau Cloud Manager (TCM) i dina program för enkel inloggning.

**Obs!** 

- De här stegen gäller Salesforce-program och kan ändras utan vår vetskap. Om de steg som beskrivs här inte motsvarar vad du ser i Salesforce kan du använda de allmänna [konfigurationsstegen för SAML](https://help.tableau.com/current/online/sv-se/saml_config_site.htm#SAML) i kombination med Salesforce-dokumentationen.
- Från och med februari 2022 krävs flerfaktorsautentisering (MFA) med Salesforce för Tableau Cloud och Salesforce.
- Konfigurationsstegen i identitetsprovidern kan vara i en annan ordning än vad du ser i Tableau Cloud eller TCM.

## Steg 1: Konfigurera SAML i Tableau Cloud eller TCM

Du måste använda informationen i SAML-inställningarna för Tableau Cloud eller TCM för att konfigurera Salesforce-programmet.

1. Logga in på Tableau Cloud\-platsen som platsadministratör och välj Inställningar > Autentisering.
2. På fliken Autentisering klickar du på knappen Ny konfiguration, väljer SAML i listrutan Autentisering och anger sedan ett namn för konfigurationen.
    
    ![Skärmbild av autentiseringsinställningar för Tableau Cloud-plats - sidan för ny konfiguration](/tableau/current/sv-se/online/sv-se/Img/saml_config_site3.png)
    
    **Obs!** Det går inte att byta namn på konfigurationer som skapats före januari 2025 (Tableau 2024.3).

Alternativt kan du göra följande i TCM:

1. Logga in i TCM som molnadministratör och välj Inställningar > Autentisering.
2. Markera kryssrutan Aktivera ytterligare en autentiseringsmetod och välj SAML i listrutan Autentisering.
3. Klicka på listrutan Konfiguration (obligatoriskt).

## Steg 2: Konfigurera ”Tableau Cloud\-programmet” i din identitetsprovider

Använd en extern klientapp med SAML 2.0 för att integrera en tjänsteleverantör med din Salesforce-organisation. Mer information finns i [Konfigurera inställningar och policyer för SAML 2.0 för den externa klientappen](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_saml.htm&type=5) i Salesforce-hjälpen (på engelska).

Alternativt kan du följa stegen som beskrivs i [Konfigurera enkel inloggning från Salesforce till Tableau Cloud](https://help.salesforce.com/articleView?id=identity_provider_examples_tableau_online.htm&type=5) (på engelska, inaktuell) om Salesforce-anslutna appar fortfarande är tillgängliga för dig.

## Steg 3: Lägg till användare till den SAML-aktiverade Tableau Cloud\-platsen eller TCM

1. När du har slutfört stegen i Salesforce-konfigurationen återgår du till din Tableau Cloud\-plats eller TCM.
2. Slutför SAML-konfigurationen genom att lägga till användarna som du tilldelade på sidan Salesforce Application Profile Assignment till Tableau Cloud eller TCM genom att välja befintliga Tableau Cloud\- eller TCM-användare, eller lägg till nya användare som du vill godkänna för SAML.
    
    När du lägger till eller importerar användare anger du även deras autentiseringstyp. På sidan Användare kan du ändra användarnas autentiseringstyp när som helst efter att ha lagt till dem. Du hittar mer information i en av följande artiklar:
    
    - [Lägga till användare på en plats](https://help.tableau.com/current/online/sv-se/sites_addusers.htm) eller [Importera användare](https://help.tableau.com/current/online/sv-se/users_import.htm) för Tableau Cloud
    - [Hantera användare med Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_users.htm) för TCM.