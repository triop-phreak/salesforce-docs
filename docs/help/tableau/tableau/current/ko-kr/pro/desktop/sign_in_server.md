---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: def4e05bbb89669f03c6e481f185905474da8f4023338d0e8d3746b69d652daf
title: Tableau Server 또는 Online에 로그인
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/sign_in_server.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/sign_in_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c360fe6b3c30f5495c75110b30f5156f08cfc109b593a3ebc6fa7d74edbed941
description: Sign in to Tableau Server or Tableau Cloud from Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Desktop에서 Tableau Server 또는 Tableau Cloud에 로그인

Tableau Server 또는 Tableau Cloud의 콘텐츠에 액세스하려면 로그인해야 합니다.

**참고:** Tableau Desktop Free Edition을 사용하여 Tableau Server 또는 Tableau Cloud에 로그인할 수 없습니다.Free Edition에 대한 자세한 내용은 [Tableau Desktop Public Edition, Free Edition 및 Professional Edition 기능 비교](https://help.tableau.com/current/pro/desktop/ko-kr/desktop_comparison.htm "Desktop 에디션에 대한 도움말 항목 링크")를 참조하십시오.

## Tableau Desktop에서 로그인

> [!TIP]
> 
> **팁**: **서버** 메뉴는 Tableau Cloud와 Tableau Server에 모두 적용됩니다.

### Tableau Desktop에서 Tableau Cloud에 로그인

1. Tableau Desktop에서 **서버** > **로그인**을 선택합니다.왼쪽 맨 아래에서 **Tableau Cloud**를 클릭합니다.
    
    ![서버 주소, 사용자 이름 및 비밀번호 필드가 있는 Tableau Server 로그인 창입니다.빠른 연결 드롭다운 메뉴가 열리고 서버 주소가 하이라이트되어 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/online_quickconnect.png)
2. Tableau 인증을 사용하도록 사이트가 설정된 경우 Tableau Cloud에 사용하는 사용자 이름(이메일 주소)과 비밀번호를 입력한 후 로그인을 클릭합니다.
    
    Tableau 인증을 통해 MFA(다단계 인증)를 사용하도록 설정하면 MFA 등록 프로세스 중에 선택한 확인 작업을 사용하여 ID를 확인하라는 메시지가 표시됩니다.ID를 확인한 후 사이트로 리디렉션됩니다.
    
    **참고:** 
    
    - Tableau Cloud에 로그인하거나 MFA를 처음으로 등록하는 경우 [다단계 인증 등록](https://help.tableau.com/current/online/ko-kr/to_signin.htm#mfa_register_user)을 참조하십시오.
    - Tableau 인증과 함께 MFA를 사용하려면 Tableau Desktop 2021.1 이상을 실행해야 합니다.
    - Tableau Desktop에서는 TCM(Tableau Cloud Manager)에 로그인할 수 없습니다.
3. 여러 사이트에 액세스할 수 있는 경우 사용할 한 사이트를 선택합니다.
    
    ![사용자 이름, 사이트 선택을 위한 드롭다운 메뉴, 로그인 단추가 있는 Tableau Cloud 로그인 페이지입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/online_signin.png)

### Tableau Desktop에서 Tableau Server에 로그인

1. Tableau Desktop에서 서버 > 로그인을 선택합니다.Tableau Server의 이름 또는 주소를 입력한 다음 연결을 클릭합니다.
    
    ![서버 주소 필드, 연결 단추, 취소 단추가 있는 Tableau Server 로그인 창](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/desktopserversignin.png)
2. Tableau Server에 [ID 풀](https://help.tableau.com/current/server-linux/ko-kr/identity_pools.htm)이 구성되었는지 여부에 따라 다음 중 하나를 수행합니다.
    
    - 사용자 이름 및 암호를 입력한 다음 로그인을 클릭합니다.여러 사이트에 액세스할 수 있는 경우 사용할 한 사이트를 선택합니다.사이트의 이름을 입력하고 사이트를 검색할 수도 있습니다.
        
        ![사용자 이름 및 비밀번호 필드가 있는 Tableau 로그인 화면입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/idpools_no_landing_page.png)
    - Tableau Server 방문 페이지에서 해당하는 로그인 옵션을 선택하고 사용자 이름과 비밀번호를 입력한 다음 로그인을 클릭합니다.
        
        ![일반 계약자 및 컨설턴트가 별도로 로그인할 수 있는 옵션이 있는 Tableau 로그인 방문 페이지입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/idpools_landing_page.png)

## Tableau Cloud 또는 Tableau Server에 대한 Tableau Desktop 연결 자동 유지

Tableau Cloud 또는 Tableau Server에 연결할 때 로그아웃하지 않는 한 Tableau Desktop에서 세션 간에서 로그인 상태가 유지됩니다.다음번에 Tableau Desktop을 시작하면 가장 최근의 연결로 자동 로그인됩니다.사용 가능한 다른 서버 및 사이트 연결로 쉽게 전환할 수 있습니다.

로그인한 서버와 사이트를 보고 두 위치에 로그인할 때 사용한 계정을 볼 수 있습니다.

- **서버** 메뉴에 로그인한 서버와 사이트가 표시됩니다.로그아웃(사용자 이름)에는 로그인할 때 사용된 계정이 표시됩니다.
    
    ![통합 문서 열기, 데이터 게시, 로그아웃 등의 옵션을 표시하는 Tableau Server 메뉴입니다.사용자의 현재 로그인 상태도 표시된 메뉴입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/qs_connecteddesktop_2.png)
- 상태 표시줄에도 이 정보가 표시됩니다.현재 서버 및 사이트를 확인하려면 사용자 이름을 마우스오버하십시오.

### 서버 전환, 사이트 전환

서버를 전환하려면 서버 메뉴에서 다른 서버에 로그인을 클릭한 다음 서버 이름과 로그인 자격 증명을 입력합니다.

여러 사이트에 액세스할 수 있는 경우 서버 메뉴에서 다른 사이트에 로그인을 클릭합니다.이 옵션은 Tableau Server 사이트에만 사용할 수 있습니다.

![Tableau Server에 로그인한 사용자가 표시된 창이며, 다른 서버에 로그인하거나 로그아웃할 수 있는 옵션이 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/qs_connecteddesktop_3.png)

### 로그아웃 또는 모든 저장된 연결 지우기

서버 및 사이트에 로그인하면 Tableau Desktop이 연결을 기억하는 보안 토큰에 사용자의 자격 증명을 저장합니다.이 토큰이 있으면 로그인할 필요 없이 서버에 직접 액세스할 수 있습니다.

서버 > 로그아웃을 클릭하여 현재 연결의 로그인 자격 증명을 지웁니다.기존의 모든 서버 연결을 제거하려면 도움말 > 설정 및 성능 > 저장된 서버 로그인 지우기를 클릭합니다.

![저장된 서버 로그인을 지우고 자동 제품 업데이트를 사용하지 않도록 설정하는 옵션을 표시하는 메뉴입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/qs_connecteddesktop_4.png)

서버 로그인이 저장되지 않도록 하려면 Tableau Server 관리자가 연결된 클라이언트를 허용하지 않도록 서버 설정을 변경하면 됩니다.이 설정은 Tableau Mobile 같은 다른 Tableau 클라이언트에도 영향을 미칩니다.자세한 내용은 Tableau Server 도움말에서 [연결된 기기의 인증](https://help.tableau.com/current/server/ko-kr/help.htm#devices_connected_credentials.htm)을 참조하십시오.

### 문제 해결

#### 서버의 인증서를 신뢰할 수 없음 오류

Tableau 자격 증명(TableauID)을 사용하여 Tableau Desktop에서 Tableau Cloud에 로그인할 때 다음 오류가 발생할 수 있습니다.

'_서버 인증서를 신뢰할 수 없습니다._'

이 문제는 로컬 네트워크가 필수 Tableau Cloud 도메인에 대한 액세스를 허용하도록 구성되지 않은 경우에 발생할 수 있습니다.이 문제를 해결하려면 사이트 관리자에게 문의하여 Tableau Cloud 브라우저 액세스에 필요한 도메인을 허용하도록 네트워크를 구성하십시오.필요한 도메인의 전체 목록은 Tableau Desktop 및 Tableau Prep 배포 가이드에서 [필요한 주소, 프록시 및 포트](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_proxy.htm)를 참조하십시오.

## Tableau Desktop에서 사용자 계정 전환(Kerberos 인증만 해당)

조직이 Tableau Desktop에서 Kerberos 인증을 사용하며 해당 인증이 실패하는 경우 사용자 이름과 암호를 제공하라는 메시지가 나타납니다.테스트 용도로 다른 사용자로 로그인하려면 다음 단계를 수행합니다.

1. 서버 메뉴에서 사용자 전환을 선택합니다.
    
    ![사용자 전환 옵션이 하이라이트되어 있는 Tableau Server 메뉴입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/examples_tableauserver5.png)
2. Tableau Server 로그인 대화 상자에서 새 사용자 이름과 암호를 입력합니다.

나중에 정상적인 자격 증명을 사용하여 로그인하려면 서버 > **원래 사용자로 전환**을 선택합니다.

![원래 사용자로 전환 옵션이 하이라이트되어 있는 Tableau Server 메뉴입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/examples_tableauserver4.png)

## Tableau Cloud 또는 Tableau Server에 직접 로그인

브라우저에서 Tableau Cloud 또는 Tableau Server 사이트에 액세스하는 방법은 조직의 설정에 따라 다를 수 있습니다.사이트 또는 서버의 URL(예: online.tableau.com 또는 https://mytableauserver)로 이동해야 하거나 SSO(Single Sign-On) 서비스가 있을 수 있습니다.

### 브라우저에서 다른 사용자 계정으로 로그인

잘못된 계정에 로그인하는 경우 다른 계정으로 전환할 수 있습니다.

1. 페이지의 오른쪽 위에 있는 사용자 메뉴에서 로그아웃을 클릭합니다.
    
    ![로그아웃 옵션](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/useracct_menus.png)
    
    **참고:** Tableau Server 사용자 메뉴에 로그아웃 명령이 표시되지 않으면 조직의 외부 IdP(ID 공급자)에서 제공하는 로그아웃 인터페이스를 사용해야 합니다.자세한 내용은 관리자에게 문의하십시오.
2. 사용자 이름 및 암호를 입력한 다음 로그인을 클릭합니다.
    
    ![Tableau 로그인 화면입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/sign_in.png)

### 브라우저에서 특정 사이트에 로그인(Tableau Server만 해당)

다중 사이트의 멤버인 경우 서버에 로그인할 때 사이트를 선택하라는 메시지가 표시됩니다.보이는 사이트 이름을 클릭하거나 이름을 검색하고 일치하는 사이트 목록에서 선택합니다.

![Tableau 사이트 검색입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/site_login_1.png)

현재 사이트의 이름이 사이트 선택기에 표시됩니다.

![사이트 메뉴에 표시된 사이트 이름](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/site_menu_user_ex.png)