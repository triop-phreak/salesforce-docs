---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4182f2b4870a98d03d7f7234764b0f71347bd9bd28674f49a6d6f7a28e95934
title: Tableau Desktop 및 Tableau Prep Builder 배포
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/blueprint/bp_client_software.md
canonical_url: https://help.tableau.com/current/blueprint/ko-kr/bp_client_software.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e426b3edca65004df5e9050034eb00b75ef88f3df1eb5b734560e549da5e48a8
description: Blueprint guidance on deploying Tableau Desktop and Prep Builder to Creator-licensed users.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Desktop 및 Tableau Prep Builder 배포

> [!TIP]
> 
> 이 콘텐츠는 조직이 데이터를 사용하여 영향력을 높이는 방법을 분석 및 개선하는 데 도움을 주는 성숙도 프레임워크인 Tableau Blueprint의 일부입니다. 여정을 시작하려면 [평가](https://www.tableau.com/ko-kr/learn/webinars/tableaus-blueprint-self-assessment)를 수행하십시오.

관리자는 Creator 라이선스가 부여된 사용자에게 [Tableau Desktop 및 Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_automate.htm)를 배포하고 설치합니다.패키지화된 설치 파일을 생성하도록 선택하면, 설치를 사용자 지정할 수 있으며 설치 프로세스 중에 최종 사용자에게 프롬프트가 표시되지 않습니다.Windows 또는 Mac 컴퓨터에 Tableau Desktop 또는 Tableau Prep Builder를 설치하면, 기본 데이터베이스 연결 드라이버가 설치됩니다.기본 드라이버의 전체 목록은 [설치하기 전에](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_intro.htm)를 참조하십시오.이러한 드라이버 중 일부 또는 전부를 설치하지 않으려면, Tableau Desktop 설치 프로그램의 사용자 지정 패널에서 목록을 사용자 지정할 수 있습니다.기본값 이외에 [추가 드라이버](http://tableau.com/ko-kr/support/drivers)가 필요한 경우 각 컴퓨터에 드라이버를 설치해야 합니다.

가상 데스크톱 지원을 통해 비영구적 가상 데스크톱 또는 정기적으로 이미지가 다시 생성되는 컴퓨터에 대해 Tableau 설치를 최적화할 수 있습니다.가상 데스크톱 지원이 사용될 때, 라이선스의 유효성을 확인하는 Tableau에 호스팅된 서비스에 Tableau Desktop 또는 Tableau Prep Builder를 연결할 수 없는 경우 사전 정의된 시간 이후에 Tableau 라이선스 제품 키 또는 로그인 기반 라이선스 관리가 자동으로 비활성화됩니다.즉, Tableau 라이선스 제품 키 또는 로그인 기반 라이선스 관리를 사용할 때 새로 고침 또는 비활성화를 수행할 필요가 없다는 뜻입니다.Tableau 라이선스 제품 키를 사용하는 데스크톱에 대한 요구 사항은 주기적으로 인터넷에 연결하는 것입니다.로그인 기반 라이선스 관리를 가상 데스크톱 환경에서 사용하려면 Tableau Server와 통신할 수 있어야 합니다.자세한 내용은 [가상 데스크톱 지원 구성](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_license_deactivate.htm)을 참조하십시오.

모범 사례 권장 사항:

최대 활성화 오류를 줄이고 가상 데스크톱 경험을 개선하며 제품 키 관리 필요성을 없애려면 로그인 기반 라이선스 관리를 사용하는 것이 좋습니다.  

로그인 기반 라이선스 관리를 사용할 때 Tableau Server에서 기본 관리 뷰를 통해 Tableau Desktop 사용량을 확인할 수 있습니다.제품 키를 사용하는 경우 [Tableau Desktop 라이선스 사용량 관리](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_reporting_admin.htm)의 지침에 따라 Tableau Desktop 라이선스 보고 기능을 설정 및 구성하고 라이선스 추적 섹션에 설명된 대로 서버 구성을 계속 진행할 수 있습니다.