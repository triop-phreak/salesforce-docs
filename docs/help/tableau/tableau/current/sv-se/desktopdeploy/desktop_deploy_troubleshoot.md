---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed4307a6bfbd4c2b61e73a58d43d8b1b0632dc7823dbac9029cdaeb20e7664aa
title: Felsök din Tableau Desktop- eller Tableau Prep Builder-installation
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/desktopdeploy/desktop_deploy_troubleshoot.md
canonical_url: https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c040f265c4d3a8c9ce49f80815b4e675986471a023049985cfc2b5dba18a1a2b
description: Troubleshoot Tableau Desktop and Prep Builder installation issues like internet and memory errors.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# Felsök din Tableau Desktop- eller Tableau Prep Builder-installation

När du installerar Tableau Desktop eller Tableau Prep Builder är det möjligt att installationen inte alltid går som planerat. I den här artikeln hittar du information om hur du felsöker problem du kan stöta på och förslag på hur du löser dem.

## Söka i supportkunskapsbasen

För att hjälpa dig hitta svaret på dina frågor snabbt kan du söka i Tableaus kunskapsbas. Kunskapsbasen innehåller felsökningstekniker som du kan använda för att åtgärda problem, beskriver kända problem som har lösts och ger svar på vanliga frågor.

1. Gå till [Kunskapsbasen](https://www.tableau.com/sv-se/support/knowledgebase) för att söka efter felsökningsartiklar.
2. Skriv in en beskrivning.
3. På sidan Support väljer du Kunskapsbasen på fliken Källa.

![Ett formulär med fält för resultatfiltrering efter produkt, version, källa och ämne.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/desktop_deploy_kb_choose.png)

## Reparera en installation (endast Windows)

En reparation av en installation är processen där du installerar en ny version av samma version över den befintliga installationen. Genom att reparera en installation hålls programvaran i ett fungerande tillstånd genom att skriva över ändrade filer och installera om saknade filer.

Så här kör du en reparation av en installation:

1. Gå till Kontrollpanelen > Program > Program och funktioner.
2. Välj Tableau-programmet från listan.
3. Högerklicka på Avinstallera/ändra.
4. I fönstret Ändra inställningar som visas klickar du på Reparera och låter sedan reparationsprocessen slutföras.

## Skapa en installationslogg

Om du arbetar med Tableau-support så kan de begära loggfiler från din installation. Tableau Desktop eller Tableau Prep Builder kan skapa en logg från installationsprocessen. Loggning är aktiverat som standard för Tableau-installationsprogrammet i både Windows och Mac. Som standard lagras loggfilerna i användarens tillfälliga mapp (den plats som anges i miljövariabeln `%temp%`) för Windows och i `/private/var/log` för Mac. Det är en god idé att behålla loggfilerna för installationsprocessen så att du kan felsöka om något går fel. I så fall kan du granska loggfilen och söka efter inlägg som inkluderar `Error` eller `Fail` för att hjälpa dig identifiera problemet.

**Obs!** När du loggar på `DEBUG`\-nivån samlas fullständig miljöinformation in när Tableau startas. Det innebär att om du har känslig information i en miljövariabel kan den inkluderas i en logg. Loggning på standardnivån `INFO` samlar bara in säker miljöinformation.

Om du vill ändra plats eller namn på loggfilerna, eller om du är osäker på om loggning är aktiverat kan du utföra följande steg. Loggning aktiveras innan du påbörjar installationen.

1. Ladda ner installationsfilen (`.exe`).
2. Öppna ett kommandofönster som administratör.
3. Gå till den katalog dit du laddade ner installationsfilen.
4. Kör följande kommando:
    
    `_<installer>_ /log "_<log_file_path_and_name>_"`
    
    Byt ut `_installer_` mot namnet på Tableau-installationsfilen och byt ut `_log_file_path_and_name_` med sökväg och namn för den fil dit du vill att installationsloggen sparas.
    
    Exempel:
    
    `tableauDesktop-64bit-2021-3-1.exe /log "C:\Users\henryw\Desktop\install.txt"`.

## Felsökning av internetfel

Tableau Desktop och Tableau Prep Builder kräver vissa brandväggs- och proxyinställningar för att läsa in kartvyer, läsa in webbsidor och för att bearbeta licensbegäranden. Om du stöter på ett av följande fel behöver organisationens nätverksadministratör utföra ändringar i konfigurationsinställningarna för nätverkets webbproxy och brandvägg.

- Licensieringsprocessen begär offlineaktivering.
- Mappvyer visas som tomma i Tableau Desktop.
- Webbsidor i instrumentpaneler vill inte läsas in.
- Det går inte att läsa in onlinekartan.

Information om hur du konfigurerar internetåtkomst för Tableau Desktop finns i [Nödvändiga adresser, proxyer och portar](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_proxy.htm).[Nödvändiga adresser, proxyer och portar](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_proxy.htm)

## Lösa minnesfel

Om Tableau får slut på minne på datorn så visas ett slut på minne-fel. Följande faktorer kan påverka minne när du använder Tableau Desktop eller Tableau Prep Builder.

- Tableau Desktop\-versionen.
    
    - Om du installerar 64-bitars Tableau Desktop på ett 64-bitars Windows-operativsystem så har Tableau tillgång till upp till 8 TB systemminne.
- Storlek på och typ av data som du analyserar. En stor korstabell med flera kolumner och miljontals rader med värden, eller en vy som visar många markeringar, kan snabbt använda upp allt minne.
- Andra program som körs på datorn.
- Datorns operativsystem.

### Möjliga lösningar

För att lösa problem med slut på minnet kan du överväga att uppgradera operativsystem eller Tableau-version till en 64-bitarsdator. På så sätt får Tableau tillgång till större mängder systemminne.

Du kan även granska data i dina arbetsböcker och hur du aggregerar dessa data när du visar dem i vyer. I stället för att visa många rader med värden vilket kan kräva en massa bläddring för att granska alla data kan du överväga att visa sammanfattade data. Tableau Desktop är mer effektivt och använder mindre minne när data i vyn visar en översikt så att du och andra i stället kan gå in på detaljnivå inom specifika områden för att få detaljerna.

Mer information om hur du optimerar prestandan för din arbetsbok finns i [Optimera arbetsboksprestanda](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#performance_tips.htm) i hjälpen för Tableau.

## Felsöka installation av Tableau Desktop Free Edition

Om du installerar Tableau Desktop Free Edition på en dator som tidigare haft en licensierad version av Tableau Desktop installerad och använder inloggningsbaserad licenshantering (LBLM), så kan det hända att alternativet ”Använd Tableau kostnadsfritt” inte visas när installationen har slutförts. Om det sker kan du inaktivera LBLM på datorn, vilket bör göra att alternativet visas.

## Felsök att öppna eller spara filer på en Dell-dator (endast Tableau Desktop)

Om du installerat Tableau Desktop på en Dell-dator och den datorn har en äldre version av programmet Dell Backup and Recovery (DBAR) installerat så kan det hända att Tableau stänger oväntat när du försöker öppna eller spara en arbetsbok eller när du försöker komma åt en datakälla. Det beror på att Dell Backup and Recovery interfererar med öppna- och spara-åtgärderna för 64-bitarsversionen av Tableau Desktop. Information om hur du löser det här problemet finns i artikeln [Fel ”Tableau har slutat fungera” Öppna eller spara en fil på en Dell-dator](http://kb.tableau.com/articles/issue/error-tableau-has-stopped-working-opening-or-saving-file-on-a-dell?lang=sv-se) i Tableau-kunskapsbasen.

## Felsöka underhållsuppdateringar (endast Tableau Desktop)

Tableau erbjuder underhållsuppdateringar vid regelbundna intervall för att versioner av Tableau Desktop som stöds. Följande tabell listar orsaker till varför underhållsuppdateringar inte installeras på en specifik installerad version av Tableau Desktop.

<table class="simple-table"><tbody><tr><th>Orsak</th><th>Beskrivning</th><th>Lösning</th></tr><tr><td>Ditt produktunderhåll kan ha gått ut.</td><td>Du kan välja att köpa support- och underhållstjänster för att få löpande tillgång till produktuppdateringar, teknisk support och så vidare men det måste förnyas.</td><td>Information om hur du förnyar ditt produktunderhåll finns i <a href="https://www.tableau.com/sv-se/support/product-renewal-faqs" target="_blank">Vanliga frågor om produktförnyelse</a> på Tableau-webbplatsen.</td></tr><tr><td>Underhållsdatum för din produktnyckel är inte uppdaterat.</td><td>Om du vet att dina underhållstjänster är aktiva så kan du behöva uppdatera förfallodatum för underhåll för din produktnyckel.</td><td>Uppdatera produktnyckeln med det datum då din aktuella underhållsperiod löper ut genom att öppna <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> och välja <span class="uicontrol">Hjälp</span> &gt; <span class="uicontrol">Hantera produktnycklar</span>.<p>Välj produktnyckeln och klicka på <span class="uicontrol">Uppdatera</span>. Stäng och starta om <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</p><p>Om det här inte löser problemet eller om underhållsdatum inte stämmer så kan du kontakta Tableau Support..</p></td></tr><tr><td>Det finns en fördröjning mellan underhållsversionen och uppmaningen att uppdatera.</td><td>Det kan gå flera dagar mellan när en underhållsversion först blir tillgänglig och när den finns tillgänglig via produktuppdateringsprocessen. Det ger användare och administratörer tid att utvärdera och testa versionen i sina miljöer innan de installerar den.</td><td>Om du inte vill vänta på den automatiska produktuppdateringsprocessen så kan du logga in på Tableau <a href="http://customer.tableau.com/" target="_blank">kundportalen</a> och ladda ner den senaste underhållsversionen. Information om hur du laddar ner produkter finns i <a href="https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_download_and_install.htm#installer" target="_blank" class="xref">Installera från användargränssnittet</a> i den här guiden.</td></tr><tr><td>Produktuppdateringar är inaktiverade.</td><td>Som användare eller administratör så kan du inaktivera automatiska produktuppdateringar. På så sätt kan du själv styra när produktuppdateringar distribueras till datorerna. Om du inaktiverar det här alternativet så inaktiveras menyalternativet <span class="uicontrol">Aktivera automatiska produktuppdateringar</span>. Det inaktiverar även produktalternativet <span class="uicontrol">Sök efter produktuppdateringar</span>.</td><td>Om du är användare öppnar du <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, går till <span class="uicontrol">Hjälp</span> &gt; <span class="uicontrol">Inställningar och prestanda</span> och avmarkerar kryssrutan bredvid <span class="uicontrol">Aktivera automatiska produktuppdateringar.</span> Därefter startar du om Tableau. Om din administratör har inaktiverat produktuppdateringar för din instans av <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> så är det här alternativet inte tillgängligt.<p>Om du är en administratör kan du aktivera eller inaktivera produktuppdateringar för dina användare. Mer information finns i <a href="https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_product_updates_admin.htm" class="xref">Kontrollera produktuppdateringar för Tableau Desktop</a> i den här guiden.</p></td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> är fortfarande öppet på datorn.</td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> söker endast efter uppdateringar vid start.</td><td>Avsluta och starta om <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>. När <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> startar om så söker det efter produktuppdateringar.</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> kan inte kontakta Tableau-produktuppdateringsservern.</td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> måste ha åtkomst till TableauAutoUpdate.xml-filen för att söka efter produktuppdateringar.</td><td>Kontrollera att datorn har åtkomst till TableauAutoUpdate.xml-filen och att filen inte innehåller ett felmeddelande i stället för Tableau-uppdateringsinformationen. Mer information finns i <a href="https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_product_updates_admin.htm" class="xref">Kontrollera produktuppdateringar för Tableau Desktop</a> i den här guiden.</td></tr></tbody></table>