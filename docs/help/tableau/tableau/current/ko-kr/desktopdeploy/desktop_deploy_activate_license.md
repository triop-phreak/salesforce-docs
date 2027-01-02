---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c64431b8497f157d89243cc80b048064be2867cf386a29f0bf9ac114d3ff9777
title: 사용자 인터페이스에서 등록 및 활성화
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/desktopdeploy/desktop_deploy_activate_license.md
canonical_url: https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_activate_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec161c51a1abf6a9af35f4654916c53493027a9ff6dedf31645e3610777c8f91
description: Register and activate Tableau Desktop from the UI, including offline activation.
products:
  - Tableau Desktop
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사용자 인터페이스에서 등록 및 활성화

설치 프로세스를 마친 후 다음 단계는 제품을 등록하고 활성화하는 것입니다.

**참고:** Tableau Desktop Free Edition은 활성화할 필요가 없지만 등록하려면 Tableau.com에 로그인하라는 메시지가 표시됩니다.

다음 옵션 중 하나를 사용하여 라이선스를 활성화할 수 있습니다.

- **사용자 인터페이스 사용**: 이 항목의 지침을 따르십시오. 앞서 저장한 제품 키가 필요합니다. 제품을 설치하는 컴퓨터가 인터넷에 연결되어 있으면 설치 프로세스에서 제품 활성화를 안내합니다.
- **로그인 기반 라이선스 관리 사용**: Tableau Server에서 로그인 기반 라이선스 관리 지원 제품 키를 사용하는 경우 클릭 한 번으로 Tableau Desktop 및 Tableau Prep Builder를 활성화할 수 있습니다. 자세한 내용은 [로그인 기반 라이선스 관리](https://help.tableau.com/current/server/ko-kr/license_lblm.htm)를 참조하십시오.
- **오프라인 설치**: 인터넷에 연결되어 있지 않은 컴퓨터에서 제품을 설치하거나 회사 방화벽 또는 프록시가 `licensing.tableau.com` 사이트에 액세스하지 못하도록 차단하는 경우 [오프라인으로 제품 활성화](#offline)의 추가 지침에 따라 오프라인 프로세스를 완료하십시오. Tableau Prep Builder를 오프라인으로 활성화하려면 Tableau Desktop을 사용해야 합니다.
- **명령줄 사용**: 지침은 [Tableau Desktop 및 Tableau Prep Builder 활성화](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_automate.htm#license) 및 [Tableau Desktop 및 Tableau Prep Builder 등록](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_automate.htm#register)을 참조하십시오.
- **온라인 활성화**: Tableau Cloud이 있는 경우 Tableau Cloud에 로그인하여 Tableau Desktop 또는 Tableau Prep Builder를 활성화하고 사용합니다. 자세한 내용은 [Tableau Cloud 사이트 활성화](https://www.tableau.com/ko-kr/support/online-admin/license-based-management)를 참조하십시오.

**참고**: 제품 키를 이동하거나 비활성화하려면 [제품 키 이동 또는 비활성화](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_move_or_deactivate.htm)를 참조하십시오.[제품 키 이동 또는 비활성화](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_move_or_deactivate.htm)

Tableau Cloud 고객 또는 LBLM(로그인 기반 라이선스 관리) 사용 Tableau Server 고객이거나 Creator 라이선스를 구매한 경우 다음 단계를 수행합니다.

1. 설치 프로세스를 마친 후 Tableau Desktop을 엽니다. 제품을 등록하고 활성화할 수 있는 Tableau 등록 양식이 시작됩니다.
2. 등록 양식의 필드를 채운 다음 Tableau 활성화를 클릭합니다.
    
    ![Tableau Prep Builder 평가판 등록 양식입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/OfflineActivation_ActivateDialogRegTab.png)
3. 다음 옵션 중 하나를 선택합니다.
    
    - Tableau 무료 사용: 언제든지 Tableau Desktop Free Edition을 사용할 수 있습니다. 공유 및 게시를 포함한 모든 기능에 액세스하기 위해 언제든지 유료 라이선스를 활성화할 수 있습니다.
    - 제품 키로 활성화: 사용자 인터페이스를 사용하여 활성화하고 제품 키가 있는 경우 이 옵션을 사용합니다.
    - 서버에 로그인하여 활성화: 로그인 기반 라이선스 관리를 사용하여 제품을 활성화하려는 경우 이 옵션을 사용합니다.
    
    ![제품 키 사용 또는 서버 로그인 옵션이 있는 Tableau 활성화 화면](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_deploy_offline_act.png)

- **Tableau 무료 사용**: Tableau Desktop Free Edition을 설치하려면 Tableau 계정에 로그인하거나 계정을 만들어야 합니다.
- **제품 키로 활성화**: 제품 키로 활성화하는 경우 제품 키 입력 필드의 기존 텍스트를 모두 삭제합니다. [제품 키 찾기](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_product_key.htm) 절차 도중 제품 키를 저장한 위치에서 제품 키를 복사하여 텍스트 상자에 붙여 넣은 다음 활성화를 클릭합니다.
    
    ![제품 키를 요청하는 Tableau 활성화 페이지입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_activation_product_key.png)
    
    활성화 프로세스를 완료하는 두 번째 화면이 나타납니다. 계속을 클릭하여 프로세스를 마칩니다.
    
    ![Tableau가 성공적으로 활성화되었음을 확인하는 녹색 확인 표시입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_activation_success.png)
    
    Tableau가 제품 키를 인증하는 사이트에 연결할 수 없는 경우 활성화를 완료할 수 없으며, 오프라인에서 제품을 활성화해야 합니다. [오프라인으로 제품 활성화](#offline)의 지침에 따라 활성화 프로세스를 완료합니다.

- **서버에 로그인하여 활성화**: 로그인 기반 라이선스 관리를 사용하여 활성화하는 경우 서버의 URL을 입력한 후 연결을 클릭합니다.
    
    ![서버 주소를 입력하는 필드와 연결 또는 취소 단추가 있는 Tableau Server 로그인 창입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_deploy_activate_reg.png)
    
    서버에 로그인한 다음 필요에 따라 등록 페이지를 작성하고 등록을 클릭합니다.
    
    ![사용자 이름, 비밀번호, 로그인 단추에 대한 필드가 있는 Tableau 로그인 페이지입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_activate_lblm2.png)

- **Tableau Cloud 서버에 로그인하여 활성화**: Tableau Cloud를 사용하여 활성화하는 경우 Tableau Cloud을 클릭합니다.
    
    ![서버 주소를 입력하는 필드와 연결 또는 취소 단추가 있는 Tableau Server 로그인 창입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_deploy_activate_reg.png)
    
    Tableau Cloud 계정에 로그인합니다.
    
    ![사용자가 이메일 주소를 입력하고 로그인할 수 있는 양식이 표시된 Tableau Cloud 로그인 화면입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_deploy_activate_cloud.png)

1. Tableau Prep Builder를 시작합니다.
2. 활성화 페이지에서 다음 옵션 중 하나를 선택합니다.
    
    - 평가판 시작: 제품 키가 없지만 Tableau Prep Builder를 사용해보고 싶은 경우 이 옵션을 선택합니다.
    - 제품 키로 활성화: 사용자 인터페이스를 사용하여 활성화하고 제품 키가 있는 경우 이 옵션을 사용합니다.
    - 서버에 로그인하여 활성화: 로그인 기반 라이선스 관리를 사용하여 제품을 활성화하려는 경우 이 옵션을 사용합니다.
    - 라이선스 구매: Tableau 웹 사이트로 이동하여 라이선스를 구매하려면 이 옵션을 선택합니다.
    
    ![Tableau Prep Builder 활성화 창에 소프트웨어를 활성화하는 방법이 설명되어 있습니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/prep_activate.png)

- **제품 키로 활성화**: 제품 키로 활성화하려는 경우 제품 키 입력 필드에서 기존 텍스트를 삭제하고 [제품 키 찾기](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_product_key.htm) 절차에서 제품 키를 저장한 위치에서 제품 키를 복사하여 텍스트 상자에 붙여 넣은 다음 활성화를 클릭합니다.

> ![Tableau Prep Builder 제품 키 활성화 대화 상자입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/prep_productkey.png)

> 등록 양식을 완성한 다음 등록을 클릭합니다.
> 
> ![Tableau Prep Builder 평가판 등록 양식입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/OfflineActivation_ActivateDialogRegPrep.png)

- **로그인 기반 라이선스 관리**를 사용하여 활성화: 로그인 기반 라이선스 관리를 사용하여 활성화하는 경우 Tableau Server 또는 Tableau Cloud의 URL을 입력한 후 연결을 클릭합니다.

> ![제품을 활성화하기 위한 서버 URL을 입력하라는 메시지가 표시된 Tableau Prep Builder 활성화 화면입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_deploy_prep_activate.png)

> 서버에 로그인합니다.

> ![사용자 이름, 비밀번호, 로그인 단추에 대한 필드가 있는 Tableau 로그인 페이지입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_activate_lblm2.png)
> 
> Tableau Cloud 고객은 Cloud 서버에 로그인할 수 있는 위치로 리디렉션됩니다.
> 
> ![사용자가 이메일 주소를 입력하고 로그인할 수 있는 양식이 표시된 Tableau Cloud 로그인 화면입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_deploy_activate_cloud.png)

> 필요한 경우 등록 페이지를 완료하고 등록을 클릭합니다. 등록이 완료되면 Tableau Prep Builder가 열리고 데이터 준비를 시작할 수 있습니다.

> Tableau Prep Builder를 처음 사용하십니까? [시작하기 자습서](https://help.tableau.com/current/prep/ko-kr/help.htm#prep_get_started.htm)를 통해 첫 번째 흐름을 작성하는 방법을 배워보십시오.

## 오프라인으로 제품 활성화

**참고:** Tableau Desktop 및 Tableau Prep Builder용 Apple Silicon 설치 프로그램은 현재 오프라인 활성화를 지원하지 않습니다. 이 기능은 향후 릴리스에서 제공될 예정입니다. 오프라인으로 활성화해야 하는 경우 Intel 기반 설치 프로그램을 사용하십시오.

인터넷에 연결되어 있지 않은 컴퓨터에서 제품을 설치하거나 회사 방화벽 또는 프록시가 `licensing.tableau.com` 사이트에 대한 액세스를 제한하는 경우 아래의 단계를 완료하여 제품을 활성화해야 합니다. 이 절차의 모든 단계를 완료하려면 인터넷에 액세스할 수 있는 다른 컴퓨터에 액세스해야 합니다.

버전을 업그레이드하는 중이며 마지막으로 오프라인 활성화를 완료한 이후(Tableau Desktop만 해당) 유지 관리 비용을 지불한 경우 오프라인 활성화를 계속하기 전에 이메일로 [Tableau 고객 서비스](mailto:customerservice@tableau.com)에 문의하여 업데이트된 제품 키를 받으십시오.

Tableau Prep Builder를 오프라인으로 활성화하려면 제품 키가 필요하며 오프라인인 동일한 컴퓨터에 Tableau Desktop 버전 2018.1 이상이 설치되어 있어야 합니다.

1. Tableau 활성화 대화 상자에서 제품 키로 활성화를 클릭합니다.
    
    ![제품 키 사용 또는 서버 로그인 옵션이 있는 Tableau 활성화 화면](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_deploy_offline_act.png)
2. 제품 키를 입력하고 활성화를 클릭합니다.
    
    ![Tableau 활성화 창입니다. 제품 키를 입력하여 소프트웨어를 활성화합니다. Tableau 지원 사이트에 대한 링크가 제공됩니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/Offline_activate_prod_key.png)
3. 오프라인 활성화에 사용할 수 있도록 파일을 저장하라는 메시지가 나타납니다. 저장을 클릭합니다.
    
    ![Tableau 활성화 오류 메시지입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/OfflineActivation_SaveDialog.png)
    
    **참고:** 방화벽 또는 프록시 제한 때문에 오프라인 활성화 프로세스를 수행하는 경우 활성화 파일을 저장하라는 메시지가 나타나지 않을 수 있습니다. 이 경우에는 수동으로 네트워크에서 컴퓨터 연결을 끊고 이 절차를 다시 시작하면 활성화 파일을 저장하라는 메시지가 나타납니다.
4. 인터넷에 연결된 컴퓨터에서 액세스할 수 있는 위치에 파일을 저장합니다. 기본 파일 이름(`offline.tlq`)을 사용합니다.
5. **끝내기**를 클릭합니다.
6. 인터넷에 연결된 컴퓨터에서 웹 브라우저를 열고 Tableau 웹 사이트의 [활성화](http://www.tableau.com/ko-kr/support/activation) 페이지로 이동합니다.
7. 오프라인 활성화 지침에 따라 `offline.tlq` 파일을 제출하고 `activation.tlf` 파일을 만듭니다.
8. `activation.tlf` 파일을 저장하고 해당 파일을 Tableau Desktop이 설치된 컴퓨터로 복사합니다.
9. 오프라인 컴퓨터에서 `activation.tlf` 파일을 두 번 클릭하여 오프라인 활성화를 수행합니다.

1. Tableau Desktop를 시작합니다.
2. 상단 메뉴에서 도움말 > 제품 키 관리를 선택합니다.
3. 제품 키 관리 대화 상자에서 활성화를 클릭합니다.
    
    ![활성화 단추가 하이라이트된 제품 키 관리 대화 상자입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/prep_offlineactivate.png)
4. 제품 키로 활성화를 클릭하고 Tableau Prep Builder 제품 키를 입력한 다음 **활성화**를 클릭합니다.
    
    ![제품 키 사용 또는 서버 로그인 옵션이 있는 Tableau 활성화 화면](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_deploy_offline_act.png)
5. Tableau Desktop이 오프라인 상태를 감지하고 다음 메시지를 표시합니다. 저장을 클릭하여 활성화 파일을 만듭니다.
    
    ![제품을 활성화할 수 없음을 나타내는 오프라인 Tableau Prep 활성화 창입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/prep_offline_activation2.png)
6. 오프라인 컴퓨터에서 액세스할 수 있는 위치에 파일을 저장합니다. 기본 파일 이름(`offline.tlq`)을 사용합니다.
7. 인터넷에 연결된 컴퓨터에서 웹 브라우저를 열고 Tableau 웹 사이트의 [활성화](http://www.tableau.com/ko-kr/support/activation) 페이지로 이동합니다.
8. 지침에 따라 방금 만든 (`offline.tlq`) 파일을 선택하고 업로드하여 `activation.tlf` 파일을 만듭니다. Tableau Prep Builder를 활성화하려면 이 파일이 필요합니다.
    
    ![오프라인 Tableau Prep 활성화 문제 해결 단계입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/prep_offline_activation3.png)
9. 활성화 파일 업로드를 클릭합니다. 업로드가 성공했음을 알리는 확인 대화 상자가 표시됩니다.
    
    ![오프라인 Tableau Prep 활성화 성공 확인 메시지입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/prep_offline_activation4.png)
10. 확인 대화 상자에서 활성화 파일을 다운로드하는 링크를 클릭하여 활성화 프로세스를 완료합니다.
11. activation.tlf 파일을 Tableau Prep Builder가 설치된 컴퓨터로 복사합니다.
12. 오프라인 컴퓨터에서 activation.tlf 파일을 두 번 클릭하여 오프라인 활성화를 수행합니다.
13. Tableau Desktop을 닫습니다.
14. Tableau Prep Builder를 시작합니다. 등록 프로세스 양식을 작성하여 제품을 등록하라는 메시지가 표시됩니다. 이전에 Tableau 제품을 등록한 경우 필드가 자동으로 채워질 수 있습니다.