---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd540154dec83e81f16d7601c6b7096746eb4a2b33c16f1b59369994ab06e699
title: 단일 Google Cloud Platform 기반 Tableau Server 자체 배포
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/ts_gcp_single_server.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/ts_gcp_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 57308b39b97f929b371830c111c80d115022aca2482365830ff831a01afd005a
description: 공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 단일 Google Cloud Platform 기반 Tableau Server 자체 배포

## 아카이브된 콘텐츠

공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다.

최신 Tableau Server 배포 콘텐츠는 Tableau Server 도움말의 [배포](https://help.tableau.com/current/server-linux/ko-kr/install.htm) 섹션을 참조하십시오.

액세스 권한이 있는 고객에게는 Tableau Cloud이 권장됩니다. 자세한 내용은 다음을 참조하십시오.

- [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)
- [관리자를 위한 Tableau Cloud 평가판](https://help.tableau.com/current/server-linux/ko-kr/install.htm)
- [Tableau Cloud: 관리자로 시작하기](https://www.tableau.com/ko-kr/learn/get-started/online-admin)

## 소개

GCE(Google Compute Engine) VM(가상 컴퓨터)에서 Tableau Server를 설치하고 실행할 수 있습니다. Google Compute Engine VM에서 Tableau Server를 설치하고 구성하려면 다음 작업을 수행합니다.

## 1단계: Google Compute Engine VM 설정

Tableau Server를 설치할 컴퓨터 Google Compute Engine VM(가상 컴퓨터)을 만듭니다.

1. [Google Cloud Platform 콘솔](https://console.cloud.google.com/)(https://console.cloud.google.com/)에 로그인합니다.
2. 새 프로젝트를 만들고 청구를 설정합니다. 자세한 내용은 Google 웹 사이트에서 [Creating and Managing Projects(프로젝트 만들기 및 관리)](https://cloud.google.com/resource-manager/docs/creating-managing-projects)를 참조하십시오.
3. Google Cloud Platform 대시보드의 탐색 패널에 있는 **Compute**(계산)에서 **Compute Engine**을 클릭합니다.
4. **Compute Engine VM instances**(Compute Engine VM 인스턴스) 대화 상자에서 **Create**(만들기)를 클릭합니다.
5. **Create an instance**(인스턴스 만들기) 페이지에서 다음 인스턴스 속성을 지정합니다.
    
    1. **Name**(이름): VM(가상 컴퓨터)의 이름을 입력합니다.
    2. **Zone**(영역): 지연 시간을 줄이려면 데이터 원본 및 사용자와 가장 가까운 영역을 선택합니다.
    3. **Machine type**(컴퓨터 유형): Tableau Server의 [시스템 요구 사항](https://help.tableau.com/current/server-linux/ko-kr/ts_gcp_virtual_machine_selection.htm)을 충족하는 VM을 선택합니다. 예를 들어 **n1-standard-16** 컴퓨터 유형을 선택하고 **Customize**(사용자 지정)를 클릭한 다음 메모리를 **64GB**로 늘립니다.
    4. **Container**(컨테이너): 선택한 경우 **Deploy a container image to this VM instance**(이 VM 인스턴스에 컨테이너 이미지 배포)(기본값) 확인란을 선택 취소합니다.
    5. **Boot disk**(부트 디스크): **Change**(변경)를 클릭하고 지원되는 Linux 배포 중 하나(예: **Ubuntu 16.04 LTS**)를 128GB의 SSD 영구 디스크와 함께 선택한 다음 **Select**(선택)를 클릭합니다.
    6. **Identity and API access**(ID 및 API 액세스): 기본 설정을 사용합니다.
    7. **Firewall**(방화벽): **Allow HTTP traffic**(HTTP 트래픽 허용) 및 **Allow HTTPS traffic**(HTTPS 트래픽 허용)을 선택합니다.
6. 설정이 완료되면 선택 내용을 검토한 다음 **Create**(만들기)를 클릭합니다.

## 2단계: Google Compute Engine VM에 연결

GCE(Google Compute Engine) VM(가상 컴퓨터)을 만든 후에는 VM에 연결하고 Tableau Server를 설치할 준비를 해야 합니다.

1. **Compute Engine** 콘솔에서 **VM instances**(VM 인스턴스)를 클릭합니다.
2. VM 인스턴스 목록에서 인스턴스를 선택합니다.
3. **Connect**(연결) 열에서 **SSH** 팝업 메뉴를 클릭하고 **Open in browser window**(브라우저 창에서 열기)를 클릭합니다.

Google Compute Engine VM에 연결하는 방법에 대한 자세한 내용은 Google 웹 사이트에서 [인스턴스에 연결](https://cloud.google.com/compute/docs/instances/connecting-to-instance)을 참조하십시오.

## 3단계: Google Compute Engine VM에 Tableau Server 설치

GCE(Google Compute Engine) VM(가상 컴퓨터)에 Tableau Server를 설치하는 작업은 다른 모든 서버에 설치하는 작업과 유사합니다.

1. 다음 중 하나를 수행하여 Tableau Server 설치 프로그램을 VM에 복사합니다.
    
    - **설치 프로그램 직접 다운로드**. VM에 로그인한 상태에서 브라우저를 열고 [Tableau Server 다운로드 페이지](http://www.tableau.com/ko-kr/products/server/download/linux)로 이동한 다음 64비트 버전의 Tableau Server를 다운로드합니다.
    - **VM에 설치 프로그램 복사**. Tableau Server 설치 프로그램의 복사본이 컴퓨터에 있는 경우 이 복사본을 VM에 복사합니다. VM에 설치 프로그램을 배치할 폴더를 만듭니다. 컴퓨터에서 Tableau Server 설치 프로그램 파일(예: tableau-server-2020-2-3.x86\_64.rpm)을 VM에 업로드합니다. Google Compute Engine VM에 파일을 복사하는 방법에 대한 자세한 내용은 Google 웹 사이트에서 [Transferring Files to Instances](https://cloud.google.com/compute/docs/instances/transfer-files)(인스턴스에 파일 전송)를 참조하십시오.
2. VM에서 Tableau Server 설치 프로그램을 실행하여 서버 설치 프로세스를 시작합니다. 설치 프로세스는 다른 모든 서버에서와 같은 방식으로 작동합니다. 자세한 내용은 [Tableau Server 설치 및 구성](https://help.tableau.com/current/server-linux/ko-kr/install_config_top.htm)을 참조하십시오.

## 4단계: 원격 브라우저에서 Tableau Server 액세스

인증된 사용자만 Tableau Server를 설치한 Google Compute Platform VM(가상 컴퓨터)에 액세스할 수 있는지 확인합니다.

1. Google Compute Platform 콘솔의 **Compute**(계산)에서 **Compute Engine**을 클릭하고 **VM instances**(VM 인스턴스)를 클릭합니다. VM에 연결된 외부 IP 주소를 찾습니다.
2. VM이 아닌 다른 컴퓨터에서 브라우저를 엽니다.
3. 브라우저에서 VM에 설치한 Tableau Server의 외부 IP 주소를 입력합니다. 예: `http://13.64.47.61`
    
    **참고:** 외부 IP는 임시 주소입니다. 인스턴스를 중지하면 이 임시 주소가 해제되고 다시 시작할 때 새 외부 IP 주소가 할당됩니다. 인스턴스를 중지하는 경우 브라우저를 사용하여 서버에 액세스하려면 새 외부 IP 주소를 검색해야 할 수 있습니다. GCP는 영구적인 정적 IP 주소를 제공합니다. 이번에는 URL이 올바르게 확인되고 Tableau Server의 인스턴스에 대한 로그인 페이지로 연결됩니다.
4. 설치 프로세스의 끝에서 만든 관리자 사용자의 자격 증명을 사용하여 로그인합니다. 로그인하면 Tableau Server 콘텐츠 페이지가 표시됩니다.

Tableau Server에 대한 액세스를 제어하는 것에 대한 자세한 내용은 [ID 저장소](https://help.tableau.com/current/server-linux/ko-kr/plan_identity_store.htm)를 구성하는 방법을 참조하십시오.

## 5단계: Google Compute Engine VM에 Tableau Server 데이터 게시

GCE(Google Compute Engine) VM(가상 컴퓨터)에 Tableau Server를 설치한 후에는 조직의 인증된 사용자가 서버에 통합 문서 및 데이터 원본을 게시할 수 있습니다. 프로세스는 사용자가 VM에서 실행되는 서버에 로그인해야 한다는 점을 제외하면 Tableau Server를 온프레미스에 설치한 경우와 동일합니다.

사용자 게시를 허용하기 전에 Tableau Server에서 게시자 사이트 역할을 사용하여 각 사용자를 만들고 게시자 권한을 사용자에게 할당해야 합니다. 자세한 내용은 [Tableau Server에 사용자 추가](https://help.tableau.com/current/server-linux/ko-kr/users_add.htm)를 참조하십시오.

Tableau Server에 통합 문서 및 데이터 원본을 게시하려는 사용자는 할당된 자격 증명을 사용하여 클라우드 서버 IP 주소로 서버에 로그인해야 합니다. 자세한 내용은 [Tableau Server에 통합 문서를 게시하는 방법](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm)을 참조하십시오.

## 6단계: Tableau Server 라이선스 관리

Google Cloud Platform 콘솔 또는 VM 자체에서 GCE(Google Compute Engine) VM(가상 컴퓨터)을 종료하는 경우 Tableau Server 라이선스를 관리할 필요가 없습니다. GCP Compute Engine 콘솔을 사용하여 영구 SSD 디스크가 포함된 [Google Compute Engine VM을 중지](https://cloud.google.com/compute/docs/instances/stopping-or-deleting-an-instance)하면 VM [요금이 발생하지 않지만](https://cloud.google.com/compute/docs/instances/stopping-or-deleting-an-instance) VM에 연결된 리소스에 대한 요금은 계속해서 발생합니다.

VM을 삭제하면 외부 저장소를 포함한 모든 리소스 할당이 취소됩니다. VM이 더 이상 필요하지 않은 경우 VM을 삭제해야 할 수 있습니다. VM을 종료하고 삭제하기 전에는 항상 Tableau Server 라이선스를 비활성화하십시오.

VM을 삭제하기 전에 다음을 수행하십시오.

1. VM에 로그인합니다.
2. Tableau Server의 백업을 만든 다음 VM을 더 이상 사용할 수 없게 된 후 액세스할 수 있는 다른 위치(예: [Google Cloud Storage](https://cloud.google.com/compute/docs/instances/transfer-files))에 `.tsbak` 파일을 복사합니다. 자세한 내용은 [Tableau Server의 전체 백업 및 복원 수행](https://help.tableau.com/current/server-linux/ko-kr/backup_restore.htm)을 참조하십시오.
3. [tsm licenses deactivate](https://help.tableau.com/current/server-linux/ko-kr/cli_licenses_tsm.htm#TSMDeactivate) 명령을 사용하여 Tableau Server 제품 키를 비활성화합니다. 이제 VM을 종료하고 삭제할 수 있습니다.