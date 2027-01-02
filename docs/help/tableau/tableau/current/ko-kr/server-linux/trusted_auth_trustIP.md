---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 71ab23eccc3c4650f31570a08e87f70b2c358f5f1d31e6c39db3cc28eeef79b1
title: Tableau Server에 신뢰할 수 있는 IP 주소 또는 호스트 이름 추가
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/trusted_auth_trustIP.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/trusted_auth_trustIP.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b73ac83d6b2481ecd49f3da4918bb04257e7ca76d741ee88df3f8e322f2e7172
description: Add trusted IP addresses or host names to Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server에 신뢰할 수 있는 IP 주소 또는 호스트 이름 추가

신뢰할 수 있는 인증 설정의 첫 번째 단계는 하나 또는 여러 웹 서버의 요청을 인식하고 신뢰할 수 있는 Tableau Server를 구성하는 것입니다.

1. 브라우저에서 TSM을 엽니다.
    
    https://<server\_name>:8850. 자세한 내용은 [Tableau 서비스 관리자 웹 UI에 로그인](https://help.tableau.com/current/server-linux/ko-kr/sign_in_tsm.htm)을 참조하십시오.
2. 구성 탭에서 Identity & Access(ID 및 액세스)를 클릭한 다음 신뢰할 수 있는 인증을 클릭합니다.
3. 신뢰할 수 있는 인증 아래에서 신뢰할 수 있는 각 호스트의 이름 또는 IP 주소를 입력한 다음 추가를 클릭합니다.
    
    ![신뢰할 수 있는 인증 구성 스크린샷](/tableau/current/ko-kr/server-linux/ko-kr/Img/tsm-ui-trustedauth.png)
    
    **참고:**  
    지정한 값이 모든 이전 설정을 완전히 재정의합니다. 따라서 기존 목록을 수정하려는 경우 호스트의 전체 목록을 포함해야 합니다.  
      
    정적 IP 주소 필요: 지정하는 웹 서버는 호스트 이름을 사용하는 경우에도 정적 IP 주소를 사용해야 합니다.  
      
    신뢰할 수 있는 티켓(2단계에서 구성하여 [신뢰할 수 있는 인증](https://help.tableau.com/current/server-linux/ko-kr/trusted_auth.htm)에 표시된 티켓)을 요청하는 컴퓨터와 Tableau Server 간에 하나 이상의 프록시 서버가 있는 경우 `tsm configuration set gateway.trusted` 옵션을 사용하여 이러한 프록시 서버도 신뢰할 수 있는 게이트웨이로 추가해야 합니다. 단계에 대해서는 [Tableau Server에 대한 프록시 및 부하 분산 장치 구성](https://help.tableau.com/current/server-linux/ko-kr/proxy.htm)을 참조하십시오.
4. 토큰 길이(선택 사항)에 값을 입력합니다.
    
    토큰 길이는 신뢰할 수 있는 각 티켓의 문자 수를 결정합니다. 기본 설정인 24자는 무작위 144비트를 제공합니다. 값은 9와 255(포함) 사이의 정수로 설정할 수 있습니다.
5. 구성 정보를 입력한 후 보류 중인 변경 내용 저장을 클릭합니다.
6. 페이지 맨 위에서 보류 중인 변경 내용을 클릭합니다.
    
    ![보류 중인 변경 내용이 있음을 나타내는 Tableau Server Manager 툴바입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/tsm-ui-pending-changes-btn.png)
7. 변경 내용 적용 후 다시 시작을 클릭합니다.

1. 다음 명령을 입력합니다.
    
    tsm authentication trusted configure -th <trusted IP address or host name>
    
    위 명령에서 `<trusted IP address>`는 웹 서버의 IPv4 주소 또는 호스트 이름이 쉼표로 구분된 목록이어야 하며 각 호스트 이름 또는 IP 주소는 따옴표로 묶어야 합니다.
    
    **참고**: 지정한 값이 모든 이전 설정을 완전히 재정의합니다. 따라서 `tsm authentication trusted configure -th` 명령에 전체 호스트 목록을 포함시켜야 합니다. (`tsm authentication trusted configure -th` 명령을 반복적으로 실행하여 호스트 목록을 추가할 수 없습니다.)
    
    예를 들면 다음과 같습니다.
    
    tsm authentication trusted configure -th "192.168.1.101", "192.168.1.102", "192.168.1.103" 
    
    또는
    
    tsm authentication trusted configure -th "webserv1", "webserv2", "webserv3" 
    
    **참고:**  
    목록의 각 호스트 이름 또는 IP 주소는 큰따옴표로 묶어야 하며 그 다음에 쉼표, 쉼표 다음에는 공백이 하나 있어야 합니다.  
    지정하는 웹 서버는 호스트 이름을 사용하는 경우에도 정적 IP 주소를 사용해야 합니다.
2. 신뢰할 수 있는 티켓(2단계에서 구성하여 [신뢰할 수 있는 인증](https://help.tableau.com/current/server-linux/ko-kr/trusted_auth.htm)에 표시된 티켓)을 요청하는 컴퓨터와 Tableau Server 간에 하나 이상의 프록시 서버가 있는 경우 `tsm configuration set gateway.trusted` 옵션을 사용하여 이러한 프록시 서버도 신뢰할 수 있는 게이트웨이로 추가해야 합니다. 단계에 대해서는 [Tableau Server에 대한 프록시 및 부하 분산 장치 구성](https://help.tableau.com/current/server-linux/ko-kr/proxy.htm)을 참조하십시오.
3. 다음 명령을 입력하여 모든 서버 구성 파일의 변경 내용을 저장합니다.
    
    tsm pending-changes apply
    
    보류 중인 변경 내용을 적용하려면 서버를 다시 시작해야 하는 경우 `pending-changes apply` 명령은 서버가 다시 시작됨을 알리는 메시지를 표시합니다. 서버가 중지된 경우에도 이 메시지가 표시되지만 이 경우 다시 시작은 없습니다. `--ignore-prompt` 옵션을 사용하여 이 메시지를 표시하지 않을 수 있지만 다시 시작 동작은 변경되지 않습니다. 변경 내용을 적용해도 다시 시작할 필요가 없는 경우 메시지 없이 변경 내용이 적용됩니다. 자세한 내용은 [tsm pending-changes apply](https://help.tableau.com/current/server-linux/ko-kr/cli_pending-changes.htm#pending-changes-apply)를 참조하십시오.
    
    json 파일을 Tableau Server에 전달하여 수행할 수 있는 다른 선택적인 신뢰할 수 있는 인증 구성(레거시 지원, 로깅 및 시간 제한 설정)이 있습니다. 자세한 내용은 [trustedAuthenticationSettings 엔터티](https://help.tableau.com/current/server-linux/ko-kr/entity_trusted_auth.htm)를 참조하십시오.

다음으로 [Tableau Server에서 티켓을 받기 위한 웹 서버 구성](https://help.tableau.com/current/server-linux/ko-kr/trusted_auth_webrequ.htm)을 해야 합니다.