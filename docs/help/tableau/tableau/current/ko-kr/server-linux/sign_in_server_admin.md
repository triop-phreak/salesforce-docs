---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a482663c3e6e47e660c5638d79f920c723a1fddcfca07fba63f0c9ae657f7656
title: Tableau Server 관리 영역에 로그인
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/sign_in_server_admin.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/sign_in_server_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7935aaeeded15c516fd93b9e7a3e65dc221a9b3a0748497c807c022ce5051428
description: Sign in to the Tableau Server admin area as a server administrator.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 관리 영역에 로그인

Tableau Server의 서버 관리자는 관리 설정에 액세스하여 사이트, 사용자, 프로젝트를 구성하고 기타 콘텐츠 관련 작업을 수행할 수 있습니다.

프로세서, 캐싱, 인증, 분산 배포 및 기타 관련 구성과 같은 서버 설정을 변경하려면 [Tableau 서비스 관리자 웹 UI에 로그인](https://help.tableau.com/current/server-linux/ko-kr/sign_in_tsm.htm)을 참조하십시오.

Tableau Desktop을 실행하고 있으며 Tableau Server에 로그인하여 콘텐츠 및 데이터 원본을 게시하거나 액세스하려는 경우 [Tableau Desktop에서 Tableau Server에 로그인](https://help.tableau.com/current/pro/desktop/ko-kr/sign_in_server.htm)을 참조하십시오.

다음은 Tableau Server 관리 페이지에 로그인하는 방법입니다.

1. 브라우저를 열고 서버 URL을 입력합니다.예를 들어 다음과 같은 URL을 입력할 수 있습니다.
    
    `http://localhost/`(서버 컴퓨터에서 직접 작업하는 경우)
    
    `http://MarketingServer/`(서버 이름을 아는 경우)
    
    `http://10.0.0.2/`(서버 IP 주소를 아는 경우)
    
    서버가 포트 80을 _사용하지 않는_ 경우 다음 예와 같이 URL에 포트 번호를 포함시킵니다.
    
    `http://localhost:8000/`
    
    `http://MarketingServer:8080/`
    
    `http://10.0.0.2:8888/`
    
    ... 여기서, `8000`, `8080` 또는 `8888`은 구성된 포트입니다.
    
    [ID 풀](https://help.tableau.com/current/server-linux/ko-kr/identity_pools.htm) 구성 여부에 따라 Tableau Server에 다음 페이지 중 하나가 표시됩니다.
    
    - ID 풀이 구성되지 않은 경우 사용자 이름과 비밀번호를 입력할 수 있는 페이지
        
        ![사용자 이름 및 비밀번호 필드가 있는 Tableau 로그인 화면입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/idpools_no_landing_page.png)
    
    - ID 풀이 구성된 경우 기본(초기 풀(TSM 구성됨)) 및 보조(ID 풀) 로그인 옵션이 있는 Tableau Server 방문 페이지
        
        ![일반 계약자 및 컨설턴트가 별도로 로그인할 수 있는 옵션이 있는 Tableau 로그인 방문 페이지입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/idpools_landing_page.png)
2. Tableau Server 설치를 마칠 때 만든 서버 관리자의 자격 증명을 입력합니다.
    
    기본 사이트의 메인 페이지로 이동되며 사용자와 사이트를 만들고 콘텐츠를 관리할 수 있습니다.

## 서버 관리자 계정 및 비밀번호 재설정

초기 서버 관리자 계정의 비밀번호를 찾을 수 없는 경우 다음 명령을 실행합니다.

1. [tsm reset](https://help.tableau.com/current/server-linux/ko-kr/cli_reset_tsm.htm).
2. `tabcmd initialuser`.[initialuser](https://help.tableau.com/current/server-linux/ko-kr/tabcmd_cmd.htm#initialu)를 참조하십시오.

## 이 섹션의 다른 문서