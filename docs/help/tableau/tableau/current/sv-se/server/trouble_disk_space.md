---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c3cac34175af38a6a4f3989d72f418aeb3ff8e00a6d8f2c0dd6b49d440052eb
title: Felsöka användningen av diskutrymme på Tableau Server-noder
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/trouble_disk_space.md
canonical_url: https://help.tableau.com/current/server/sv-se/trouble_disk_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8987d42c29d988039fceb76f04ccfa5cabe345372bb0f1f95d9613c38b84374
description: Troubleshoot and reduce disk space usage on Tableau Server nodes.
---
[Hoppa till huvudinnehåll](#main-content)

# Felsöka användningen av diskutrymme på Tableau Server-noder

Prestandan kan påverkas om det är ont om tillgängligt diskutrymmet på en Tableau Server\-nod. Om det lediga utrymmet blir för litet kan Tableau Server börja fungera på ett oförutsägbart sätt.

Du kan övervaka det lediga diskutrymmet genom att konfigurera Tableau Server så att information om diskanvändningen sparas (aktiverat som standard). Om du vill kan du också aktivera e-postaviseringar som skickas när det börjar bli ont om diskutrymme. Du hittar mer information i [Konfigurera aviseringar för serverhändelser](https://help.tableau.com/current/server/sv-se/email.htm).

**Obs!** Övervakningen av diskutrymme mäter mängden ledigt diskutrymme på varje servernod. Mängden tillgängligt utrymme kan påverkas av program eller processer som inte är en del av Tableau Server.

Om du märker att Tableau Server\-installationen börjar få ont om ledigt diskutrymme bör du vidta åtgärder för att frigöra mer utrymme. Det här avsnittet innehåller några rekommendationer om hur du kan göra det. Du kan också hitta användbar information i Tableaus kunskapsbas: [Efter att hårddiskutrymmet tagit slut kan några av processerna inte starta](https://help.salesforce.com/s/articleView?id=001471670&type=1 "En kunskapsbasartikel om brist på diskutrymme som hindrar processer från att starta").

## Visa diskanvändningen på Tableau Server\-noder

När övervakning av diskanvändning är aktiverat (aktiverat som standard) kan serveradministratörer använda administratörsvyn [Serverdiskutrymme](https://help.tableau.com/current/server/sv-se/adminview_space_all_nodes.htm) för att visa diskanvändningen och data motsvarande en månads användning på Tableau Server\-noderna. Den här vyn hjälper dig att upptäcka plötsliga förändringar i diskanvändningen och att se om diskanvändningen har ökat med tiden.

## Rensa bort Tableau Server\-relaterade filer

Du kan minimera utrymmet som används av Tableau Server genom att rensa bort onödiga filer.

Du kan ta bort loggfiler, tillfälliga filer och poster som inte behövs i PostgreSQL-databasen med hjälp av kommandot [`tsm maintenance cleanup`](https://help.tableau.com/current/server/sv-se/cli_maintenance_tsm.htm#cleanup). Om du vill spara loggarna innan du rensar bort dem kan du skapa ett arkiv. Du hittar mer information i [Ta bort filer som inte behövs](https://help.tableau.com/current/server/sv-se/maintenance_cleanup.htm).

När du har rensat bort loggfiler och tillfälliga filer kan du använda administratörsvyerna för att se vilka arbetsböcker och datakällor som tar upp mest utrymme på servern, och ta reda på om någon av dem inte används. Mer information finns i [Administrativa vyer](https://help.tableau.com/current/server/sv-se/adminview.htm) .

## Minska mängden loggar från samordningstjänsten

Samordningstjänsten kan generera ett stort antal transaktionsloggar vid normal användning. Som standard samlar samordningstjänsten loggarna och skapar en ögonblicksbild för var 100 000:e transaktionslogg. Ögonblicksbilder som är äldre än fem dagar tas bort. Om det finns färre än 100 000 transaktionsloggar skapas ingen ögonblicksbild och loggarna lämnas kvar tills tröskelvärdet för transaktionsloggar nås. Det innebär att det kan bli ont om diskutrymme när loggarna ackumuleras. Som standard sparas loggarna och ögonblicksbilderna i datakatalogen för Tableau Server: `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\appzookeeper\<n>\version-2`.

Om du får ont om diskutrymme på grund av äldre transaktionsloggar kan det hända att Tableau Server-installationen genererar färre än 100 000 loggar per dag. Du kan justera antalet loggar som krävs för att utlösa genereringen av en ögonblicksbild med hjälp av alternativet `zookeeper.config.snapCount` :

`tsm configuration set -k zookeeper.config.snapCount -v <transaction_log_count>`

`tsm pending-changes apply`

Mer information finns i [zookeeper.config.snapCount](https://help.tableau.com/current/server/sv-se/cli_configuration-set_tsm.htm#zookeeper_snapCount).

#### Det går inte att komma åt Tableau Server eller TSM via webbgränssnittet när diskutrymmet är slut

Du kan undvika att diskutrymmet tar slut genom att konfigurera aviseringar som skickas när diskutrymmet har krympt till en viss angiven storlek. Du hittar mer information i [Konfigurera aviseringar för serverhändelser](https://help.tableau.com/current/server/sv-se/email.htm).

Om diskutrymmet tar slut kanske du inte kan komma åt Tableau Server eller TSM visa webbgränssnittet. Du kan åtgärda det här problemet genom att ta bort överflödiga filer och frigöra utrymme och sedan framtvinga en omkonfiguration av servern genom att ange en nyckel som inte finns.

1. Öppna en kommandotolk som administratör på den initiala noden.
2. Så här anger du en konfigurationsnyckel som inte finns:
    
    `tsm configuration set -k foo -v bar --force-keys`
3. Framtvinga omkonfigurationen genom att tillämpa ändringarna:
    
    `tsm pending-changes apply`

Tableau påverkas inte om du anger en nyckel som inte finns.