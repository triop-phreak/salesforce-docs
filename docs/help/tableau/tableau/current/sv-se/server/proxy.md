---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8d0bea6537007463ef91295f6cabdd8deb49ed85cae80db2aea7bf76ac247519
title: Konfigurera proxyservrar och belastningsutjämnare för Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/proxy.md
canonical_url: https://help.tableau.com/current/server/sv-se/proxy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed4305cc67cf2de9f1f2f28421e4aba93ec1c8e83eaa51295be7b57ed9e5be3c
description: Configure forward proxies, reverse proxies, and load balancers for Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera proxyservrar och belastningsutjämnare för Tableau Server

I de flesta företag måste Tableau Server kommunicera med Internet.Tableau Server har utformats för att fungera i ett skyddat internt nätverk.Konfigurera inte Tableau Server direkt på Internet eller i en DMZ.I stället bör kommunikationen mellan nätverket och Internet ske via proxyservrar.Proxyservrar för vidarebefordran förmedlar trafik inifrån nätverket till mål på Internet.Omvända proxyservrar och belastningsutjämnare förmedlar trafik från internet till mål inne i nätverket.

## Vem ska läsa denna artikel?

Den här artikeln riktar sig till IT-proffs som har erfarenhet av allmän nätverkshantering, belastningsutjämning och gatewayproxylösningar.I artikeln beskriver vi hur och när Tableau kräver åtkomst till internet samt hur du konfigurerar ditt nätverk och Tableau till att använda proxyservrar och belastningsutjämnare för åtkomst till och från internet.Det finns många tredjepartslösningar tillgängliga, så en del av innehållet i artikeln är av allmän karaktär.

Innan du konfigurerar en proxyserver, se [Kommunicera med Internet](https://help.tableau.com/current/server/sv-se/plan_network.htm).

## Konfigurera en proxyserver för vidarebefordran

För att möjliggöra kommunikation från Tableau Server till Internet driftsätter du Tableau Server bakom en proxyserver för vidarebefordran.När Tableau Server behöver resurs till Internet skickar den inte begäran direkt till Internet.Den skickar istället begäran till proxyn för vidarebefordran, som i sin tur vidarebefordrar begäran.Proxy för vidarebefordran hjälper administratörer att hantera trafiken till Internet för uppgifter som belastningsutjämning, blockering av åtkomst till platser, etc.

Om du använder en proxy för vidarebefordran måste du konfigurera de datorer som kör Tableau Server inne i nätverket för att skicka trafik till proxyn för vidarebefordran.Tableau Server stöder inte direkt eller manuell proxyautentisering.

Om du kör OpenID-autentisering med en lösning för proxy för vidarebefordran krävs ytterligare konfigurationer.Se [Konfigurera OpenID att fungera med proxy för vidarebefordran](https://help.tableau.com/current/server/sv-se/openid_auth_server_config.htm#Configur).

### Konfigurera Tableau Server på Windows för att fungera med en proxy för vidarebefordran

Stegen för att konfigurera Internetalternativ på Tableau Server-datorn beror på vilket av följande scenarier som beskriver ditt företag:

- **Din organisation använder inte en proxy för vidarebefordran**.Om din organisation inte kör en proxylösning och datorn där du installerar Tableau Server kan kommunicera med Internet, behöver du inte följa dessa rutiner.
- **En proxylösning distribueras och automatiska konfigurationsfiler definierar anslutningsinställningar**.Om din organisation använder automatiska konfigurationsfiler (t.ex. PAC- eller `.ins`\-filer) kan du använda denna information i dialogrutan Inställningar för lokalt nätverk (LAN) i Windows för att ange information om Internetanslutning.Mer information finns i [Aktivera automatisk upptäckt och konfiguration av webbläsarinställningar](https://technet.microsoft.com/en-us/library/bb496465.aspx) på Microsoft-platsen för support.
- **En proxylösning distribueras men automatiska konfigurationsfiler distribueras inte**.För detta scenario måste du konfigurera LAN-inställningar på den Windows-dator som kör Tableau Server så att anslutningarna till din proxyserver körs enligt säkerhetskontexten för Kör som tjänst-kontot.Du måste också konfigurera `localhost` och andra interna Tableau Server-instanser som undantag.

Följande procedur beskriver stegen för det sista scenariot – en proxylösning utan automatiska konfigurationsfiler där Tableau Server körs på Windows Server.

**Obs!** Om du använder en distribuerad installation av Tableau Server gör följande procedurer på den initiala servernoden och på varje ytterligare nod.

#### Steg 1: Lägg till Kör som tjänst-kontot till den lokala administratörsgruppen

För att utföra denna procedur måste du logga in på Tableau Server-datorn med som Kör som tjänst-kontot.Som standard tillämpas inte policyn ”logga in lokalt” på Kör som tjänst-kontot.Därför måste du tillfälligt lägga till Kör som tjänst-kontot i gruppen Lokala administratörer.

Om du inte har installerat Tableau Server på datorn ännu, se [Ändra Kör som tjänst-konto](https://help.tableau.com/current/server/sv-se/runas_acct.htm).Om du redan har installerat Tableau Server och konfigurerat Kör som tjänst-kontot kan du bestämma namnet på Kör som tjänst-kontot för att logga in på webbgränssnittet för TSM.Tjänstekontot för Tableau Server Run As anges på fliken Säkerhet i fönstret Konfiguration.Se [Logga in på webbgränssnittet för Tableau Services Manager](https://help.tableau.com/current/server/sv-se/sign_in_tsm.htm).

Lägg till Kör som tjänst-kontot i gruppen Lokala administratörer genom att använda stegen i [Lägg till en medlem i en lokal grupp](https://technet.microsoft.com/en-us/library/cc739265\(v=ws.10\).aspx) på Microsoft-webbplatsen.När du har konfigurerat informationen om proxyn för vidarebefordran tar du bort Kör som tjänst-kontot från gruppen Lokala administratörer.

#### Steg 2: Konfigurera proxyservern i Windows LAN-inställningar

1. Logga in på datorn där Tableau Server är installerat eller kommer att installeras med hjälp av Kör som tjänst-kontot.
2. Öppna dialogrutan Inställningar för lokalt nätverk (LAN).(Ett snabbt sätt att öppna den här dialogrutan är att söka efter `Internet Options` på Start-menyn i Windows.I dialogrutan Egenskaper för internet klickar du på fliken Anslutningar och sedan på LAN-inställningar.)
3. Under Proxyserverväljer du Använd en proxyserver för din LAN, anger proxyserverns adress och port och väljer sedan Använd inte någon proxyserver för lokala adresser.

![En dialogruta med alternativ för att konfigurera ett lokalt nätverk.](/tableau/current/sv-se/server/sv-se/Img/proxy_forward_ie_lan_settings_config.png)

Låt den här dialogrutan vara öppen och fortsätt till nästa steg.

#### Steg 3: Lägg till undantag för att kringgå proxyservern

Du lägger till undantag till denna proxykonfiguration för att garantera att all kommunikation inom ett lokalt Tableau Server-kluster (om du har en nu eller kommer att ha en senare) inte dirigeras till proxyn.

1. Klicka på Avancerad i dialogrutan för LAN-inställningar.(Den här knappen finns endast tillgänglig om du har valt alternativet att använda en proxyserver för ditt LAN.)
2. I fältet Undantag i dialogrutan Proxyinställningar, anger du följande:
    
    - `localhost`
    - Servervärdnamn och IP-adresser för andra Tableau Server-datorer i samma kluster.
    
    Använd semikolon för att separera objekt.
3. Stäng dialogrutan för proxyinställningar och dialogrutan för LAN-inställningar.
4. I dialogrutan Internetegenskaper klickar du på OK för att tillämpa inställningarna.

Fortsätt vara inloggad på datorn och fortsätt till nästa steg.

#### Steg 4: Kontrollera att proxyinställningarna inte är i konflikt med miljövariabler för Windows

Vissa organisationer konfigurerar inställningar för proxy för vidarebefordran som miljövariabler i Windows operativsystem.Om dessa inställningar konfigureras på datorn som kör Tableau Server måste du kontrollera att de inte är i konflikt med de konfigurationer du har slutfört här.

Den här verifieringen är viktig om Tableau Server är aktiverad för ATR-licensiering.ATR-licensiering är aktiverad som standard på Tableau Server version 2021.4 och senare.

1. På datorn som kör Tableau Server anger du ”avancerade systeminställningar” i sökrutan och klickar sedan på Retur för att öppna rutan **Systemegenskaper**.
2. Välj **Miljövariabler** på fliken **Avancerat**.
3. Bläddra igenom fältet **Systemvariabler**.
    
    Om `http_proxy` eller `https_proxy` har angetts kontrollerar du att värdena inte står i konflikt med den proxyserveradress du konfigurerade i det tidigare steget.
    
    - Om de befintliga inställningarna inte är i konflikt går du till ”Steg 5: Testa proxykonfigurationen”.
    - Om de befintliga inställningarna är i konflikt skapar du en ny variabel med namnet `no_proxy` och anger:
        
        - värdnamnet,
        - IP-adresser
        
        Till exempel `localhost,192.168.0.10`.Mer information finns i Microsoft MSDN-artikeln [Ange miljövariabler](https://msdn.microsoft.com/en-us/library/hh272656\(v=vs.120\).aspx).
4. Klicka på **OK**.

#### Steg 5: Kontrollera att WinHTTP-proxyinställningarna inte är i konflikt med Windows LAN-inställningarna

Om Server ATR är aktiverat (det är aktiverat som standard i Tableau Server 2021.4 eller senare) ska du kontrollera att WinHTTP-proxyn är konfigurerad och inte är i konflikt med Windows LAN-inställningarna.

1. Logga in på datorn där Tableau Server är installerat eller kommer att installeras med hjälp av Kör som tjänst-kontot.
2. Öppna kommandotolken och använd följande kommando för att bekräfta den aktuella konfigurationen:
    
    `netsh winhttp show proxy`
3. Konfigurera proxyn för WinHTTP med någon av följande metoder:
    
    - Använd följande kommando om du importerar konfigurationen från Windows LAN-inställningarna:
        
        `netsh winhttp import proxy source=ie`
    - Använd följande kommando för att konfigurera WinHTTP-proxyn separat:
        
        `netsh winhttp set proxy _<proxy server>__<proxy bypass list>_`
    
    Mer information finns under [Konfigurera proxyservern manuellt med kommandot netsh](https://docs.microsoft.com/sv-se/microsoft-365/security/defender-endpoint/configure-proxy-internet?view=o365-worldwide#configure-the-proxy-server-manually-using-netsh-command) på Microsofts webbplats.
4. Bekräfta att proxyinställningarna inte är i konflikt med andra Windows-proxykonfigurationer.

#### Steg 6: Testa proxykonfigurationen

För att testa de nya konfigurationerna, medan du fortfarande är inloggad med Kör som tjänst-kontot på Tableau Server-datorn, öppna en webbläsare och testa följande Tableau-URL:er:

[`https://mapsconfig.tableau.com/v1/config.json`](https://mapsconfig.tableau.com/v1/config.json)och [`https://api.mapbox.com/`](https://api.mapbox.com/) uppmanar dig att ladda ner en json-fil.

#### Steg 7: Ta bort Kör som tjänst-kontot från den lokala administratörsgruppen

När du har testat proxyinställningarna tar du bort Kör som tjänst-kontot från gruppen Lokala administratörer.Om du lämnar Kör som tjänst-kontot i administratörsgruppen höjs behörigheterna för Kör som tjänst-kontot och det utgör en säkerhetsrisk.

Starta om Tableau Server för att se till att alla ändringar har implementerats.

## Serverkraschrapporteraren

Om organisationen använder en proxyserver för att ansluta till Internet måste du konfigurera kraschrapporteraren för Tableau Server till att använda proxyservern.Även om du redan har konfigurerat Tableau Server att använda en proxy måste du konfigurera Serverkraschrapporteraren separat.För att konfigurera proxy för serverkraschrapporterare, se [Konfigurera serverkraschrapporteraren](https://help.tableau.com/current/server/sv-se/crashdata_server_config_keys.htm).

## Hur en omvänd proxyserver och en belastningsutjämnare fungerar med Tableau Server

Omvända proxyservrar och belastningsutjämnare är servrar som tar emot begäranden från externa klienter (internet) och vidarebefordrar dem till Tableau Server.De här lösningarna gör att Tableau Server är tillgänglig på internet utan att den individuella IP-adressen för aktuell Tableau Server behöver exponeras till internet.De kan även fungera som autentiserings- och genomflödesenheter, vilket gör att inga data lagras på ställen där någon utanför företaget kan komma åt dem.Detta krav kan vara viktigt för organisationer som omfattas av olika sekretessregler som PCI, HIPAA eller SOX.

I följande diagram illustreras kommunikationsvägen när en klient gör en begäran till Tableau Server som är konfigurerad att fungera med en omvänd proxyserver och/eller belastningsutjämnare (LB).

![Diagram över dataflödet mellan en dator, molnet och en server.](/tableau/current/sv-se/server/sv-se/Img/everybody_client_access_reverse_proxy.PNG)

1. En extern klient initierar en anslutning till Tableau Server.Klienten använder den offentliga URL:en som har konfigurerats för den omvända proxyservern/LB, till exempel `https://tableau.example.com`.(Klienten vet inte att den använder en omvänd proxyserver/LB.)
2. Omvända proxykartor som i sin tur gör en begäran till Tableau Server.I vissa scenarier kan den omvända proxyservern konfigureras för att autentisera klienten (med SSL/TLS) som en förutsättning för att skicka begäran till Tableau Server.
3. Tableau Server får begäran och skickar sitt svar till den omvända proxyservern/LB.
4. Den omvända proxyservern/LB skickar tillbaka innehållet till klienten.Från klientens synpunkt hade den precis en interaktion med Tableau Server, och kan inte veta att kommunikationen förmedlades via en eller flera mellanliggande servrar.

## TLS/SSL

Beroende på ditt gatewayscenario bör du överväga att konfigurera dina omvända proxy- och belastningsutjämningsservrar så att de använder TLS/SSL för all trafik som är extern till nätverket.Detta säkerställer integritet, innehållsintegritet och autentisering.Om du inte har installerat några andra säkerhetsåtgärder för att skydda trafiken mellan din Internet-gateway och Tableau Server rekommenderar vi även att du konfigurerar SSL mellan gateway-proxy och Tableau Server.För att kryptera trafiken mellan Tableau Server och andra interna datorer kan du använda interna eller självsignerade certifikat.

## Mobil åtkomst

Tableau Server lägger till ett X-huvud till alla HTTP-svar för Tableau Mobile-sessioner.Som standard kommer de flesta proxylösningar att bevara X-huvud.Om din gatewaylösning inte bevarar X-huvuden måste du konfigurera din proxyserver och belastningsutjämnare till att bevara följande huvud till alla HTTP-svar för mobila klientsessioner: `X-Tableau: Tableau Server`.

Om du har konfigurerat autentisering på gatewayen måste din proxyserver/LB svara på Tableau Mobile HTTP-begäranden med ett HTTP 302-svar.302 måste innehålla en omdirigering till identitetsproviderns inloggningssida.Om du vill se diagram som beskriver autentiseringssekvensen 302, se [Autentiseringssekvens för Tableau Mobile](https://community.tableau.com/s/question/0D54T00000G54tDSAR/tableau-mobile-reverse-proxy-authentication-sequence) i Tableau Community.

## Omvänd proxyserver, belastningsutjämnare och användarautentisering

Tableau Server kommer alltid att autentisera användare.Detta innebär att även om du autentiserar inkommande anslutningar vid organisationens gateway kommer Tableau Server fortfarande att autentisera användaren.

Alla klienter kommer däremot inte att ha stöd för användarautentisering med en gatewaylösning:

- För webbläsare som stöds kan du använda SAML, OpenID Connect, Kerberos, betrodda biljetter eller manuell autentisering med en omvänd proxyserver/LB.
- Tableau Mobile har stöd för SAML eller manuell autentisering med en omvänd proxyserver/LB.iOS-versionen av Tableau Mobile stöder dessutom Kerberos med en omvänd proxyserver/LB.Samma rekommendation som ovan gäller.
- Tableau Prep stöder inte autentisering med en omvänd proxyserver eller belastningsutjämnare.För fjärråtkomst använder du en VPN-lösning eller konfigurerar dina gatewaytjänster till att dirigera trafiken från Tableau Prep direkt till Tableau Server för autentisering.
- Tableau Desktop har stöd för autentisering med en omvänd proxy förutsatt att en autentiseringsmodul gör en förautentisering på den omvända proxyn innan trafiken dirigeras till Tableau Server för slutgiltig autentisering.Mer information finns i [Del 5 - Konfigurera webbnivå](https://help.tableau.com/current/guides/enterprise-deployment/sv-se/edg_part5.htm) i _Driftsättningsguiden för Tableau Server Enterprise_ och [Konfigurera autentiseringsmodulen med oberoende gateway](https://help.tableau.com/current/server/sv-se/server_tsig_configure_auth_mod.htm).

Om organisationen använder Active Directory för autentisering:

- Active Directory med aktiverad automatisk inloggning (SSPI) stöds inte med en omvänd proxy.
- Tableau Server måste konfigureras för omvänd proxy innan du konfigurerar Tableau Server för Kerberos.Mer information finns i [Konfigurera Kerberos](https://help.tableau.com/current/server/sv-se/config_kerberos.htm).

## Konfigurera Tableau Server till att fungera med en omvänd proxyserver och/eller en belastningsutjämnare

Innan du konfigurerar Tableau Server måste du samla in följande information om proxyserverns konfiguration.Du kan konfigurera Tableau Server med hjälp av kommandot `tsm configuration set`.Informationen du måste samla in motsvarar de alternativ du behöver när du kör `tsm`.

De flesta av följande tsm-alternativ används även för att konfigurera driftsättningar av Tableau Server som fungerar bakom en belastningsutjämnare.Mer information finns i [Lägga till en belastningsutjämnare](https://help.tableau.com/current/server/sv-se/distrib_lb.htm).

<table class="simple-table"><colgroup><col style="width: 25%;"><col style="width: 50%;"><col style="width: 25%;"></colgroup><thead><tr><th>Objekt</th><th>Beskrivning</th><th>Motsvarande för <code>tsm configuration set</code></th></tr></thead><tbody><tr><td style="font-weight: normal;"><span style="font-weight: normal;">IP-adress</span> eller <code>CNAME</code></td><td><p>För detta alternativ kan du antingen ange en IP-adress eller ett CNAME.</p><p>Proxy- och belastningsutjämningsservrarnas offentliga IP-adress eller adresser.IP-adressen måste vara i IPv4-format, till exempel <code>203.0.113.0</code>, och den måste vara en statisk IP.</p><p>Om du inte kan tillhandahålla en statisk IP-adress, eller om du använder molnproxyer eller externa belastningsutjämnare, kan du ange DNS-värdet för CNAME (Canonical Name) som klienterna kommer att använda för att ansluta till Tableau Server.Detta CNAME-värde måste konfigureras på din omvända proxylösning för att kommunicera med Tableau Server.</p></td><td><code>gateway.trusted</code></td></tr><tr><td>FQDN</td><td>Det fullständiga domännamnet som människor använder för att nå Tableau Server, till exempel <code>tableau.example.com</code>.Tableau Server stöder inte kontextbyten för detta alternativ.Följande webbadress stöds till exempel inte: <code>example.com/tableau</code>.</td><td><code>gateway.public.host</code></td></tr><tr><td>Icke-FQDN</td><td>Eventuella underdomännamn för proxy- eller LB-servrarna.I exemplet <code>tableau.example.com</code> är subdomännamnet <code>tableau</code>.</td><td><code>gateway.trusted_hosts</code></td></tr><tr><td>Alias</td><td>Eventuella offentliga alternativa namn för proxy- eller LB-servrarna.I de flesta fall betecknas alias med CNAME-värden.Ett exempel är en proxyserver <code>bigbox.example.com</code> och CNAME-poster för <code>ftp.example.com</code> och <code>www.example.com</code>.</td><td><code>gateway.trusted_hosts</code></td></tr><tr><td>Portar</td><td>Portnummer för trafik från klienten till omvänd proxyserver.</td><td><p><code>gateway.public.port</code></p></td></tr></tbody></table>

Om du använder en distribuerad installation av Tableau Server kör du följande kommandon för `tsm` på den initiala noden i ditt kluster.

1. Ange följande kommando för att ställa in FQDN som klienterna ska använda för att nå Tableau Server via proxy- och/eller LB-servrarna, där `name` är FQDN:
    
    `tsm configuration set -k gateway.public.host -v "_name_"`
    
    Om du till exempel når Tableau Server genom att ange `https://tableau.example.com` i webbläsaren anger du följande kommando:
    
    `tsm configuration set -k gateway.public.host -v "tableau.example.com"`
2. Ange följande kommando för att ställa in proxy- och/eller LB-servrarnas adress eller CNAME, där `server_address` är IPv4-adressen eller CNAME-värdet:
    
    `tsm configuration set -k gateway.trusted -v "_server_ip_address_"`
    
    Om organisationen använder flera proxy- och/eller LB-servrar anger du flera IPv4-adresser och separerar dem med kommatecken.IP-intervall stöds inte.Minimera antalet poster för `gateway.trusted` i syfte att förbättra start och initiering av Tableau Server.
3. Ange följande kommando för att ange alternativa namn för proxy-/LB-servrarna, till exempel deras fullständiga domännamn, eventuella ej fullständiga domännamn och eventuella alias.Om det finns mer än ett namn separerar du namnen med ett kommatecken.
    
    `tsm configuration set -k gateway.trusted_hosts -v "_name1_, _name2_, _name3_"`
    
    Till exempel:
    
    `tsm configuration set -k gateway.trusted_hosts -v "proxy1.example.com, proxy1, ftp.example.com, www.example.com"`
4. Om proxyservern använder SSL för att kommunicera med Internet kör du följande kommando som talar om för Tableau att den omvända proxyservern använder port 443 istället för port 80:
    
    `tsm configuration set -k gateway.public.port -v 443`
    
    **Obs!** Om proxyservern använder SSL för att kommunicera med Tableau Server måste SSL konfigureras och aktiveras på Tableau Server.
5. Ange följande kommando för att göra ändringarna:
    
    `tsm pending-changes apply`
    
    Om de väntande ändringarna kräver att servern startas om visar kommandot `pending-changes apply` en kommandotolk så att du vet att en omstart kommer att ske. Kommandotolken visas även om servern stoppas, men i så fall sker ingen omstart. Du kan utelämna tolken med alternativet `--ignore-prompt`, men det påverkar inte omstartsbeteendet. Om ändringarna inte kräver omstart används de utan någon kommandotolk. Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/current/server/sv-se/cli_pending-changes.htm#pending-changes-apply).

## Konfigurera den omvända proxy- eller belastningsutjämningsservern till att fungera med Tableau Server

När en klient använder Tableau Server via en omvänd proxyserver eller belastningsutjämnare måste specifika meddelanderubriker bevaras (eller läggas till).Alla servrar i meddelandekedjan måste representeras i inställningarna `gateway.trusted_hosts` och `gateway.trusted`.

Följande grafik visar exempelrubriker för en meddelandekedja med ett hopp där proxyservern kommunicerar direkt med Tableau Server:

![Ett diagram som visar dataflödet från en klient till Tableau via en proxy.](/tableau/current/sv-se/server/sv-se/Img/everybody_client_access_config.png)

Följande grafik visar exempelrubriker för en meddelandekedja med flera hopp där meddelandet går igenom två proxyservrar innan det ansluts till Tableau Server:

![Ett diagram över rubrikerna som skickas från en klient, genom två proxyservrar, till servern.](/tableau/current/sv-se/server/sv-se/Img/proxy_reverse_headers.png)

Följande tabell beskriver vad dessa rubriker är och hur de relaterar till konfigurationsinställningarna på Tableau Server:

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 25%;"><col style="width: 50%;"><col style="width: 25%;"></colgroup><tbody><tr><td style="font-weight: bold;">Rubriker</td><td><b>Beskrivning</b></td><td><b>Relaterade inställningar för Tableau Server</b></td></tr><tr><td><code>REMOTE_ADDR</code> och <code>X-FORWARDED-FOR</code> (<code>XFF</code>)</td><td>Tableau Server behöver dessa rubriker för att bestämma den ursprungliga IP-adressen för förfrågningar.Rubriken <code>X-FORWARDED-FOR</code> måste presentera IP-adresskedjan till Tableau Server i den ordning som anslutningarna har skett.</td><td>IP-adressen du anger i <code>gateway.trusted</code> måste matcha IP-adressen som visas i <code>REMOTE_ADDR</code>. Om du har skickat in flera adresser i <code>gateway.trusted</code> måste en av dem matcha IP-adressen som visas i <code>REMOTE_ADDR</code>.</td></tr><tr><td><code>HOST</code> och <code>X-FORWARDED&nbsp;HOST</code> (<code>XFH</code>)</td><td>Dessa rubriker används för att generera absoluta länkar till Tableau Server när den svarar på klienten.Rubriken <code>X-FORWARDED-HOST</code> måste presentera värdnamn till Tableau Server i den ordning som anslutningarna har skett.</td><td>De värdnamn som presenteras i rubriken <code>X-FORWARDED-HOST</code> måste ingå i de värdnamn som du anger i <code>gateway.trusted_hosts</code>.</td></tr><tr><td><code>X-FORWARDED-PROTO</code> (<code>XFP</code>)</td><td>Den här rubriken krävs om SSL är aktiverat för trafik från klienten till proxyn, men inte för trafik från proxyn till Tableau Server.<p>Rubrikerna med <code> X-FORWARDED-PROTO</code> är viktiga i scenarier där HTTP eller HTTPS inte upprätthålls i varje hopp i meddelanderutten.Om till exempel omvänd proxy kräver SSL för externa förfrågningar, men trafiken mellan omvänd proxy och Tableau Server inte är konfigurerad för att använda SSL krävs rubriker med <code>X-FORWARDED-PROTO</code>.Vissa proxylösningar lägger till rubriker med <code>X-FORWARDED-PROTO</code> automatiskt och andra gör det inte.Slutligen, beroende på din proxy-lösning, kan du behöva konfigurera vidarebefordran av port för att översätta begäran från port 443 till port 80.</p><p>Relaterad KB-artikel: <a href="https://help.salesforce.com/s/articleView?id=001474173&amp;type=1" target="_blank">”Det gick inte att logga in” och ”Ogiltigt användarnamn eller lösenord” Fel med SAML efter uppgradering</a>.</p></td><td><p>Portkonfiguration på omvänd proxy (inkommande anslutningar från klient och utgående anslutningar till Tableau Server) måste anges i motsvarande parameter: <code>gateway.public.port</code>, som portklienterna använder för att ansluta till proxy.</p><p>Om proxyservern använder SSL för att kommunicera med Tableau Server måste SSL konfigureras och aktiveras på Tableau Server.</p></td></tr></tbody></table>

## Validera konfigurationen för omvända proxyservrar och belastningsutjämnare

Om du vill validera din gateway-till-Tableau Server-konfiguration ska du publicera arbetsböcker och datakällor med Tableau Server-webbredigering eller Tableau Desktop.Om du ansluter med en webbläsare till Tableau Server från Internet ska du se till att du använder en [rekommenderad webbläsare](https://www.tableau.com/sv-se/products/techspecs#server).Publicera och visa arbetsböcker som använder befintliga datakällor samt en datakälla som du har publicerat.Använd länkarna nedan för att bekanta dig med anslutning till Tableau Server som slutanvändare.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 65%;"><col style="width: 35%;"></colgroup><tbody><tr><th>Uppgift</th><th>Dokumentation</th></tr><tr><td>Översikt över webbredigering.</td><td><a href="https://help.tableau.com/current/pro/desktop/sv-se/web_author_home.htm" target="_blank">Använda Tableau på webben</a></td></tr><tr><td>Logga in på Tableau Server från <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> eller från en webbläsare.</td><td><a href="https://help.tableau.com/current/pro/online/windows/sv-se/sign_in_server.htm" target="_blank">Logga in på Tableau Server eller Online</a></td></tr><tr><td>Publicera en arbetsbok till Tableau Server</td><td><a href="https://help.tableau.com/current/pro/desktop/sv-se/publish_workbooks_howto.htm" target="_blank">Publicera en arbetsbok</a></td></tr><tr><td>Publicera en datakälla.</td><td><a href="https://help.tableau.com/current/pro/desktop/sv-se/publish_datasources.htm" target="_blank">Publicera en datakälla</a></td></tr><tr><td>Öppna arbetsbok från Tableau Server.</td><td><a href="https://help.tableau.com/current/pro/desktop/sv-se/environ_workbooksandsheets_workbooks.htm#open-from-server" target="_blank">Öppnar arbetsbok från servern</a></td></tr><tr><td>Logga ut från servern (med Desktop).</td><td><a href="https://help.tableau.com/current/pro/online/windows/sv-se/sign_in_server.htm" target="_blank">Logga in på Tableau Server eller Online</a></td></tr><tr><td>Ladda ner arbetsboken från en webbläsare.</td><td><a href="https://help.tableau.com/current/pro/desktop/sv-se/export.htm" target="_blank">Ladda ner arbetsböcker</a></td></tr><tr><td>Kontrollera att tabcmd (från en klient som inte är server) fungerar.</td><td><a href="https://help.tableau.com/current/server/sv-se/tabcmd.htm">tabcmd</a></td></tr></tbody></table>

## Relaterade ämnen

- [Internetrelaterade krav i Tableau Desktop](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_proxy.htm)
- [Lägga till en belastningsutjämnare](https://help.tableau.com/current/server/sv-se/distrib_lb.htm)