---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e1dede58585f8fe9ee3da1a9134dc214fca58092c9d0182f89759c27d3de5efc
title: Tableau Desktop 및 Tableau Prep 라이선스 유지 관리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/license_subscriptions_enterprise.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/license_subscriptions_enterprise.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79667e32e16d16a5073b397aa72817e1762a9887b4758460ac31ffa9a79bae38
description: Maintain term licenses for Tableau Desktop and Tableau Prep.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Desktop 및 Tableau Prep 라이선스 유지 관리

Tableau Desktop 및 Tableau Prep Builder 라이선스는 한시적 라이선스 모델을 통해 취득할 수 있습니다.그러나 새 Tableau Server 또는 새 Tableau Cloud 구독을 구입하면 Tableau Desktop 또는 Tableau Prep Builder에 대한 제품 키가 더 이상 발급되지 않습니다.대신 로그인 기반 라이선스 관리를 사용하여 Tableau Server 또는 Tableau Cloud를 활성화하고 로그인합니다.자세한 내용은 [로그인 기반 라이선스 관리를 사용하여 Tableau 활성화](https://help.tableau.com/current/online/ko-kr/license_lblm.htm)를 참조하십시오.

중단 없이 계속 서비스를 제공하려면 한시적 라이선스를 갱신하고 제품 키를 새로 고쳐야 합니다.지정된 기간이 만료될 때마다 한시적 라이선스를 지속적으로 갱신할 수 있습니다.한시적 라이선스를 갱신하지 않고 기간이 만료되면 Tableau 작동이 중지되고 소프트웨어에 더 이상 액세스할 수 없게 됩니다.라이선스 갱신에 대한 자세한 내용은 [Tableau 라이선스 갱신 방법](https://www.tableau.com/ko-kr/support/renew)을 참조하십시오.

**참고**: Tableau Prep의 평가판 라이선스는 설정된 기간(일반적으로 14일) 후에 만료됩니다.평가 기간이 만료된 후에는 [라이선스를 구매](https://www.tableau.com/ko-kr/pricing/individual)해야 제품을 계속해서 사용할 수 있습니다.

## 라이선스에 대한 데이터 보기

Tableau Desktop 또는 Tableau Prep을 설치한 후 응용 프로그램을 열고 상단 메뉴에서 도움말 > 제품 키 관리로 이동하여 보유한 라이선스 유형 및 만료 시기에 대한 정보를 볼 수 있습니다.

또한 가상 데스크톱(ATR) 옵션을 사용하지 않는 경우 이 대화 상자에서 제품 키를 활성화 또는 비활성화하거나 유지 관리 제품 키를 갱신할 수 있습니다.

**참고**: Tableau는 다양한 기능을 제공하는 한시적 라이선스를 제공합니다.보유한 라이선스의 유형은 제품 필드에 표시됩니다.제공되는 사용자 기반 라이선스의 다양한 유형에 대한 자세한 내용은 Tableau Server 도움말에서 [사용자 기반 라이선스](https://help.tableau.com/current/server/ko-kr/license_server_overview.htm#user-based)를 참조하십시오.  
  
기존 Tableau Desktop 사용자는 영구 라이선스를 보유하고 있을 수 있습니다.영구 라이선스는 만료되지 않고 제품 키 관리 대화 상자의 라이선스 만료 필드에 "영구적"이 표시됩니다.그러나 제품 업데이트 및 기술 지원에 액세스하려면 지원 및 유지 관리 서비스를 구매해야 합니다.이러한 서비스를 계속해서 받으려면 서비스를 갱신해야 합니다.Tableau Desktop에 대한 영구 라이선스는 더 이상 제공되지 않습니다.

![새로 고침 단추가 하이라이트된 제품 키 관리 대화 상자입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/licensekey_refresh.png)

제품 키에 대한 작업을 수행하려면 다음 단추를 사용하십시오.

- 새로 고침(로그인 기반 라이선스 관리 및 가상 데스크톱은 제외): 새로 고침 단추를 클릭하여 만료되는 유지 관리 라이선스를 갱신한 후 Tableau Desktop을 닫았다가 다시 시작합니다.유지 관리 만료 날짜가 업데이트되지 않으면 라이선스 관리자에게 키 또는 유지 관리 계약이 변경되었는지 확인하십시오.
    
    위의 제품 키 관리 대화 상자에 표시된 것처럼 라이선스 만료 값이 "영구적"으로 나열된 제품 키는 레거시 제품 키입니다.Tableau 고객 포털에 나열된 유지 관리 종료 날짜가 Desktop 제품 키 관리 대화 상자에 표시된 날짜보다 이후인 경우 언제든지 영구 제품 키를 새로 고칠 수 있습니다.
    
    제품 키(영구 제품 키 제외)가 만료 날짜에 도달한 경우 제품 키를 갱신할 수 없습니다.Tableau 고객 포털을 방문하여 업데이트된 구독 제품 키를 얻고 새 활성화를 수행하십시오.제품 키가 만료 날짜에 도달하지 않은 경우 제품 키를 새로 고칠 수 있습니다.아직 만료되지 않은 제품 키를 새로 고치면 "라이선스 만료" 값만 변경되고 제품 키는 변경되지 않습니다.만료 날짜가 되면 제품 키가 변경됩니다.
    
    명령줄에서 유지 관리 키를 새로 고치려면 Tableau Desktop 및 Tableau Prep 배포 가이드에서 [제품 키 새로 고침](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_automate.htm#refresh-the-product-key-tableau-desktop-only)을 참조하십시오.
    
    **참고:**Tableau Desktop 제품이 오프라인인 경우 제품 키를 새로 고칠 수 없습니다.오프라인 모드에서 Tableau Desktop 제품을 활성화하는 경우 Tableau 고객 포털에서 새 키를 구해 활성화해야 합니다.
- 비활성화(로그인 기반 라이선스 관리 및 가상 데스크톱은 제외): 목록에서 제품 키를 선택하고 비활성화를 클릭하여 제품 키를 비활성화합니다.제품 키를 다른 컴퓨터로 이동해야 하거나 이 컴퓨터에서 제품 키가 더 이상 필요하지 않은 경우 제품 키를 비활성화합니다.
    
    제품 키 비활성화에 대한 자세한 내용은 Tableau Desktop 및 Tableau Prep 배포 가이드에서 [제품 키 이동 또는 비활성화](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_move_or_deactivate.htm)를 참조하십시오.
- **활성화**: Tableau Desktop 또는 Tableau Prep을 설치한 후 활성화를 클릭하여 활성화 대화 상자를 열고 제품 키를 입력합니다.오류가 발생하고 제품 키를 사용하여 Tableau Desktop 또는 Tableau Prep을 활성화할 수 없는 경우 [Tableau 지원](https://www.tableau.com/ko-kr/support/case#create_case)에 문의하십시오.
    
    제품 키 [활성화](https://help.tableau.com/current/pro/desktop/ko-kr/license_activation.htm)에 대한 자세한 내용은 Tableau Desktop 및 Tableau Prep 배포 가이드에서 [제품 활성화 및 등록](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_download_and_install.htm#activate-and-register-your-product)을 참조하십시오.

## 무중단 라이선싱을 사용하여 자동으로 제품 키 갱신

Tableau 버전 2021.1부터 인터넷에 연결된 Tableau Desktop 및 Tableau Prep Builder 사용자는 더 이상 수동으로 제품 키를 갱신하지 않아도 될 수 있습니다. 사용자가 Tableau Desktop또는 Tableau Prep Builder에 로그인한 경우 구독 만료 14일 전부터 조치를 취하지 않아도 한시적 라이선스가 자동으로 갱신됩니다. 영구 제품 키는 자동으로 갱신되지 않으므로 제품 키 관리 메뉴 옵션을 사용하여 수동으로 갱신해야 합니다.

Tableau Desktop 및 Tableau Prep Builder에서는 활성 제품 키의 자동 갱신을 시도합니다. 자동 갱신이 실패할 경우 라이선스 만료 14일 전에 사용자에게 경고를 표시합니다. Tableau는 제품 키의 갱신을 3회(라이선스 만료 14일 전, 2일 전, 1일 전) 시도하여 구독 갱신의 결과로 연장된 라이선스 종료 날짜를 반영합니다. Tableau Desktop 사용자가 해당 시간 동안 Tableau Desktop에 로그인하지 않으면 제품 키가 갱신되지 않습니다. 매일 Tableau Desktop에 로그인하지 않는 사용자의 경우 제품 키 관리 메뉴 옵션을 사용하여 제품 키를 갱신해야 합니다.

## Tableau Desktop 라이선스 사용량 및 만료 데이터 추적

Tableau Server에서 Tableau Desktop에 대한 라이선스 사용량 및 만료 데이터를 추적하고 보려면 라이선스 데이터를 설정된 간격으로 Tableau Server로 보내도록 Tableau Desktop을 구성한 다음 Tableau Server에서 보고를 사용하도록 설정해야 합니다.

이렇게 하면 서버 관리자가 2개의 보고서에 액세스할 수 있습니다.

- Desktop 라이선스 사용량: 서버 관리자는 이 보고서에서 조직의 Tableau Desktop 라이선스에 대한 사용량 데이터를 볼 수 있습니다.
- Desktop 라이선스 만료: 서버 관리자는 이 보고서에서 만료되었거나 유지 관리 갱신이 필요한 Tableau Desktop 라이선스에 대한 정보를 볼 수 있습니다.

라이선스 보고를 사용하도록 Tableau Desktop 및 Tableau Server를 구성한 경우 Tableau Server에 관리자로 로그인하면 분석 섹션의 서버 상태 페이지에 이 2개의 보고서가 표시됩니다.

![다양한 서버 상태 대시보드입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/server_status_licensing.png)

이러한 보고서가 목록에 표시되지 않으면 Tableau Desktop 및 Tableau Server에서 Tableau Desktop 사용량 보고가 구성되지 않은 것일 수 있습니다.

Tableau Desktop 및 Tableau Server에서 사용량 보고를 구성하는 방법에 대한 자세한 내용은 Tableau Desktop 및 Tableau Prep 배포 가이드에서 [Tableau Desktop 라이선스 사용량 관리](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_reporting_admin.htm)를 참조하십시오.

## 추가 리소스

라이선스 관리에 대한 자세한 내용은 다음 항목을 참조하십시오.

- 제품 키를 찾고 Tableau Desktop 또는 Tableau Prep Builder를 활성화하려면 [제품 키의 위치](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_download_and_install.htm#wheres-my-product-key)를 참조하십시오.
- 제품 키를 비활성화하거나 다른 컴퓨터로 이동하려면 [Tableau Desktop 이동 또는 비활성화](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_move_or_deactivate.htm)를 참조하십시오.
- 비영구 가상 데스크톱 또는 정기적으로 이미지로 다시 설치되는 컴퓨터의 제품 키에 대한 자세한 내용은 [가상 데스크톱 지원 구성](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_license_deactivate.htm)을 참조하십시오.
- Tableau Server 또는 Tableau Cloud의 제품 키 관리에 대한 자세한 내용은 라이선스 개요([Linux](https://help.tableau.com/current/server-linux/ko-kr/license_server_overview.htm) | [Windows](https://help.tableau.com/current/server/ko-kr/license_server_overview.htm))를 참조하십시오.
- 라이선스 갱신 프로세스에 대해 자세히 알아보거나 라이선스를 갱신하려면 [Tableau 라이선스 갱신 방법](https://www.tableau.com/ko-kr/support/renew)을 참조하십시오.