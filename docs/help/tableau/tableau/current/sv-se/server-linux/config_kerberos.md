---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 50a06e5b8a823be8288de0208987c3aff53c00e19e5c6f1ed842a3994c56f8fc
title: Konfigurera Kerberos
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/config_kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/config_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b17b6480e0a4b7bdd5e257f5f2f74f7fee4cc76cd9a4325479a9229a9327598
description: Configure Tableau Server for Kerberos to provide single sign-on across your organization.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera Kerberos

Det går att konfigurera Tableau Server för att använda med Kerberos. På så sätt får du en enkel inloggningsupplevelse med alla program inom organisationen. Innan du konfigurerar Tableau Server för Kerberos måste du se till att miljön uppfyller [Kerberos-krav](https://help.tableau.com/current/server-linux/sv-se/kerberos_requ.htm).

**Obs!** Kerberos saknar stöd för begränsad delegering av SSO i Tableau Server. (Stöd finns för begränsad delegering av datakällor). Mer information finns i Enkel inloggning (SSO, Single-Sign On) i [Kerberos-krav](https://help.tableau.com/current/server-linux/sv-se/kerberos_requ.htm).

Aktivera Kerberos och ange en keytab-fil för användarautentisering för att konfigurera Kerberos. Den angivna keytab-filen måste konfigureras med tjänsteleverantörsnamnet för användarautentisering i Tableau Server. Vid användning av Kerberos-autentisering för datakällor ska dessa inloggningsuppgifter inkluderas i den enskilda keytab-fil som anges för Kerberos-konfigurationen i Tableau Server.

Vi rekommenderar att du skapar en säkerhetskopia av keytab-filen på en säker plats utanför Tableau Server som del av din katastrofåterställningsplan. Den keytab-fil som läggs till i Tableau Server lagras och distribueras till andra noder via klientfiltjänsten. Filen lagras dock inte i ett återställningsbart format. Läs mer i [Klientfiltjänst (CFS) för Tableau Server](https://help.tableau.com/current/server-linux/sv-se/server_process_cfs.htm).

1. Öppna TSM i en webbläsare:
    
    https://<tsm-computer-name>:8850. Du hittar mer information i [Logga in på webbgränssnittet för Tableau Services Manager](https://help.tableau.com/current/server-linux/sv-se/sign_in_tsm.htm).
2. Klicka på Användaridentitet och åtkomst på fliken Konfiguration och klicka sedan på Autentiseringsmetod.
3. Välj Kerberos i listrutemenyn under Autentiseringsmetod.
4. Välj Aktivera Kerberos för enkel inloggning (SSO) under Kerberos.
5. Klicka på Välj fil och leta upp önskad fil på datorn för att kopiera keytab-filen till servern.
    
    ![Skärmbild: Konfigurera Kerberos](/tableau/current/sv-se/server-linux/sv-se/Img/tsm-ui-kerberos.png)
6. Klicka på Spara väntande ändringar när du har angett konfigurationsinformationen.
7. Klicka på Väntande ändringar längst upp på sidan:
    
    ![Ett Tableau Server Manager-verktygsfält som indikerar att det finns väntande ändringar.](/tableau/current/sv-se/server-linux/sv-se/Img/tsm-ui-pending-changes-btn.png)
8. Klicka på Tillämpa ändringarna och starta om.

1. Kopiera keytab-filen medan Tableau Server körs på datorn och kör följande kommando för att ange behörigheter för filen:
    
    `chmod 644 "/path/keytab_file"`
    
    Om Tableau Server körs i en distribuerad klusterdriftsättning måste du distribuera keytab-filen manuellt till varje nod och sedan ange behörigheter. Kopiera keytab-filen till samma katalog för varje nod i klustret. När du har kopierat keytab-filen till varje nod och ange för filen kör du följande TSM-kommandon på en nod. Konfigurationen tillämpas på varje nod.
2. Skriv följande kommando för att ange plats och namn för keytab-filen:
    
    `tsm authentication kerberos configure --keytab-file <path-to-keytab_file>`
3. Skriv följande kommando för att aktivera Kerberos:
    
    `tsm authentication kerberos enable`
4. Kör `tsm pending-changes apply` för att använda ändringarna.
    
    Om de väntande ändringarna kräver att servern startas om visar kommandot `pending-changes apply` en kommandotolk så att du vet att en omstart kommer att ske. Kommandotolken visas även om servern stoppas, men i så fall sker ingen omstart. Du kan utelämna tolken med alternativet `--ignore-prompt`, men det påverkar inte omstartsbeteendet. Om ändringarna inte kräver omstart används de utan någon kommandotolk. Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/current/server-linux/sv-se/cli_pending-changes.htm#pending-changes-apply).

## Bekräfta SSO-konfigurationen

När Tableau Server har startats om testar du Kerberos-konfigurationen via en webbläsare på en annan dator genom att ange Tableau Server-namnet i URL-fönstret:

![Ett tomt webbläsarfönster som visar ”http://tableau\_server” i adressfältet.](/tableau/current/sv-se/server-linux/sv-se/Img/saml_browser.png)

Du bör bli autentiserad automatiskt för Tableau Server.