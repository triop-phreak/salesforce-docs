---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f462160ef8fc53b905e090051dc601412e75a330424b2cf83e312b629be4de12
title: Ändra Windows-klienttjänsten
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/to_bridge_site_settings_win.md
canonical_url: https://help.tableau.com/current/online/sv-se/to_bridge_site_settings_win.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6f69a80a62fb0fd142276cea481de4bf302959979255bd72a245e152f24ed423
description: Configure the Tableau Bridge Windows client to run as a service.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Ändra Windows-klienttjänsten

För att en klient ska kunna ingå i en pool bör klienten köras som en Windows-tjänst (tjänstläge). Som standard är en klient inställd på att köras som en Windows-tjänst så att den kan ladda realtidsförfrågningar och uppdateras i bakgrunden, utan att kräva att en dedikerad användare är inloggad på maskinen. För att en klient ska kunna köras som en Windows-tjänst måste Windows-användarkontot som kör klienten vara medlem i den lokala administratörsgruppen på maskinen.

**Obs!** Om du är ägare till en datakälla och hanterar klienten själv kommer din klient inte att inkluderas i poolen. Men om du vill att Bridge-schemat (äldre) ska köras i bakgrunden även när du inte är inloggad på datorn, måste din klient köras som en Windows-tjänst (tjänstläge).

1. Öppna Windows systemfält och klicka på Bridge-ikonen för att öppna klienten.
2. Välj Servicei rullgardinsmenyn Läge. Ett inloggningsfönster visas.
    
    ![Kör Tableau Bridge kontinuerligt som en Windows-tjänst.](/tableau/current/sv-se/online/sv-se/Img/to_sync_run_as_service.png)
3. Ange dina lokala administratörsuppgifter.
    
    I din lista över Windows-tjänster visas Bridge som en Tableau Bridge-tjänst. Du kan se detta i Windows Services-konsolen eller på fliken Tjänster i Aktivitetshanteraren.

### Starta om Windows-klienten

Hur du startar om klienten varierar beroende på om klienten körs i program- eller tjänstläge.

- För programläge: från klientmenyn väljer du Avsluta.
- För tjänstläge: på listrutemenyn Läge väljer du Program, på klientmenyn väljer du Avsluta. I dialogrutan väljer du kryssrutan Avsluta klienten och stoppa aktiviteter och klickar på Stäng.
- ![En dialogruta med en varning om att stängning av Tableau Bridge-klienten kommer att stoppa livefrågor och schemalagda uppdateringsåtgärder.](/tableau/current/sv-se/online/sv-se/Img/bridge_exit_service.png)

### Avlänka Windows-klienten

Högerklicka på Bridge-ikonen i Windows-systemfältet och välj Ta bort länk.

![En meny med alternativen Hjälp, Ta bort länk och Avsluta.](/tableau/current/sv-se/online/sv-se/Img/to_sync_unlink.png)

Mer information om alternativet Ta bort länk finns i [Upphör med att hålla data uppdaterad genom Bridge](https://help.tableau.com/current/online/sv-se/to_sync_signout_unlink.htm#unlink-effects).

### Sluta köra Bridge som en Windows-tjänst

För att stoppa klienten från att köras som en tjänst, ändra dess läge.

1. Öppna Windows systemfält och klicka på Bridge-ikonen för att öppna klienten.
2. I rullgardinsmenyn Läge väljer du Program.
    
    ![Kör Tableau Bridge som en applikation istället för en tjänst.](/tableau/current/sv-se/online/sv-se/Img/to_sync_revert_to_application.png)

När klienten körs i programläge kan livefrågor och schemalagda uppdateringar endast köras när användaren är inloggad på Windows-användarkontot på den dator där klienten körs.

### Byt plats som en klient är associerad med

När du vill använda en klient för att hålla innehåll publicerat på en annan Tableau Cloud\-plats fräscht, kan du ta bort länken till den befintliga klienten och autentisera till den nya platsen från klienten.

1. Öppna Windows systemfält och klicka på Bridge-ikonen för att öppna klienten.
2. I rullgardinsmenyn väljer du Ta bort länk.
    
    ![Ta bort länken för att ta bort all information och sluta skicka uppdateringar till Tableau Cloud](/tableau/current/sv-se/online/sv-se/Img/to_sync_unlink.png)  
    
    Ta bort länk-funktionen tar bort listan över datakällor som använder Bridge (äldre)-scheman, scheman och anslutningsinformation från klienten.
3. Öppna Windows systemfält och klicka på Bridge-ikonen för att öppna klienten.
4. Logga in på den nya platsen när du ombeds med dina inloggningsuppgifter som platsadministratör.
5. Gör en eller båda av följande åtgärder för att konfigurera klienten:
    
    - Om den här klienten uppdaterar datakällor som är associerade med en specifik klient, be datakällans ägare att konfigurera om sina datakällor och uppdatera scheman.
    - Om du vill att den här klienten ska underlätta liveanslutningar eller extraktanslutningar som använder onlinescheman ser du till att den nya klienten ingår i poolen. Mer information finns i [Konfigurera pooler](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm).

När du avlänkar en klient kan du också behöva ta bort Bridge (äldre) scheman för de datakällor som klienten uppdaterade. De andra datakällorna fortsätter att ha dataaktualitetsuppgifter som utförs av andra registrerade klienter i poolen.

Mer information finns i [Upphör med att hålla data uppdaterad genom Bridge](https://help.tableau.com/current/online/sv-se/to_sync_signout_unlink.htm#unlink-effects).