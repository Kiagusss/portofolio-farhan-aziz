import { CursorProvider, CursorFollow, Cursor } from "@/components/ui/cursor";

export default function Index() {
  return (
    <div className="min-h-screen bg-[#111019] text-white overflow-x-hidden relative">
      {/* Background Text "Work" */}
      <div
       className="absolute text-[120px] md:text-[200px] font-medium font-rubik text-[#111019] pointer-events-none z-[1] opacity-50 md:opacity-100"
  style={{
    top: "1620px", // bisa diubah sesuai kebutuhan
    left: "70%", // biar selalu di tengah horizontal
    transform: "translateX(-50%)", // koreksi agar benar-benar center
    WebkitTextStroke: "1px #35324d",
    
  }}
      >
        Work
      </div>

      {/* Header/Navigation */}
      <header className="flex justify-between items-center px-5 md:px-[100px] py-6 md:py-[44px] relative z-10">
        <div className="text-white font-bebas text-[32px] md:text-[40px] font-normal">
          Kiagus
        </div>
        <nav className="hidden md:flex items-center gap-[37px]">
          <div className="text-white font-bebas text-[30px] font-normal cursor-pointer">
            About
          </div>
          <div className="text-white font-bebas text-[30px] font-normal cursor-pointer">
            Work
          </div>
          <div className="w-[141px] h-[47px] rounded-[10px] bg-[#292929] flex items-center justify-center cursor-pointer">
            <div className="text-white font-bebas text-[30px] font-normal">
              Get in Touch
            </div>
          </div>
        </nav>
        <div className="md:hidden text-white text-[24px] cursor-pointer">
          <i className="ti ti-menu-2"></i>
        </div>
      </header>

      {/* Hero Section */}
      <section className="text-center px-5 py-16 md:py-[120px] relative z-[5]">
        <h1 className="text-white font-rubik text-[32px] md:text-[70px] font-medium mb-3 md:mb-5 leading-tight">
          Kiagus Ahmad
        </h1>
        <h2 className="text-white font-rubik text-[32px] md:text-[70px] font-medium mb-3 md:mb-5 leading-tight">
          Portofolio Website.
        </h2>
        <p className="text-[#999] font-rubik text-[16px] md:text-[20px] font-medium mb-8 md:mb-10">
          UI/X Designer, and Front End Engineer
        </p>
        <button className="w-[140px] md:w-[159px] h-[60px] md:h-[71px] rounded-[10px] bg-[#0057ff] flex items-center justify-center mx-auto cursor-pointer">
          <span className="text-white font-bebas text-[20px] md:text-[25px] font-normal">
            get Started
          </span>
        </button>
      </section>

      {/* Background Text "About" */}
      <div
      className="absolute text-[120px] md:text-[200px] font-medium font-rubik text-[#111019] pointer-events-none z-[1] opacity-50 md:opacity-100"
  style={{
    top: "800px", // bisa diubah sesuai kebutuhan
    left: "50%", // biar selalu di tengah horizontal
    transform: "translateX(-50%)", // koreksi agar benar-benar center
    WebkitTextStroke: "1px #35324d",
  }}
      >
        About
      </div>

      {/* About Section */}
      <section className="px-5 md:px-[88px] py-16 md:py-[100px] relative z-[5]">
        <h3 className="text-white font-rubik text-[24px] md:text-[40px] font-normal mb-8 md:mb-10 max-w-full md:max-w-[661px]">
          I'm Kiagus, Indonesian UI Designer, Developer, And Coffe Enthusiast.
        </h3>
        <div className="rounded-[10px] border border-[#2e2e2e] bg-[#111019] p-6 md:p-[53px] flex flex-col lg:flex-row gap-6 md:gap-[48px] items-start">
          <div>
            <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/1746716e1f9bd07e5bf334e6e9de4f1de0e48015?width=800"
            alt="Profile"
            className="w-full lg:w-[400px] h-[300px] lg:h-[469px] rounded-[5px] flex-shrink-0 object-cover"
          />
           <CursorProvider>
            <Cursor>
          <svg
            className="size-6 text-blue-500"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 40 40"
          >
            <path
              fill="currentColor"
              d="M1.8 4.4 7 36.2c.3 1.8 2.6 2.3 3.6.8l3.9-5.7c1.7-2.5 4.5-4.1 7.5-4.3l6.9-.5c1.8-.1 2.5-2.4 1.1-3.5L5 2.5c-1.4-1.1-3.5 0-3.3 1.9Z"
            />
          </svg>
        </Cursor>
        <CursorFollow>
          <div className="bg-blue-500 text-white px-2 py-1 rounded-lg text-sm shadow-lg">
            Designer
          </div>
        </CursorFollow>
      </CursorProvider> 
          </div>
          
          <div className="flex-1">
            <p className="text-white font-rubik text-[16px] md:text-[20px] font-normal text-justify mb-4 md:mb-[26px]">
              My name is Kiagus Ahmad Farhan aziz, I am commonly called Aziz/Kiagus. I have expertise in the field of design, which I am engaged in when I am in my spare time, Have soft skills such as problem solving and TeamWork. Currently studying at Smk Taruna Bhakti Depok, Department of Software and Game Development (PPLG). In this Department, I studied software such as web creation, applications, games, and so on.
            </p>
            <p className="text-white font-rubik text-[16px] md:text-[20px] font-normal text-justify mb-4 md:mb-[26px]">
              Now I am doing a project given by the school, my task is usually to do design for web views and also apply design into code.
            </p>
            <p className="text-white font-rubik text-[16px] md:text-[20px] font-normal text-justify mb-4 md:mb-[26px]">
              I'm interested in web design and mobile. However I am very interested in learning more in further development, such as Flutter, and React JS which I just learned earlier.
            </p>
            <div className="flex gap-[10px] mb-4">
              <div className="w-[30px] h-[30px] rounded-[5px] bg-[#292929] flex items-center justify-center cursor-pointer">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g clipPath="url(#clip0_70_43)">
                    <path d="M15.3125 0H4.6875C2.09867 0 0 2.09867 0 4.6875V15.3125C0 17.9013 2.09867 20 4.6875 20H15.3125C17.9013 20 20 17.9013 20 15.3125V4.6875C20 2.09867 17.9013 0 15.3125 0Z" fill="white"/>
                    <path d="M15.3125 0H4.6875C2.09867 0 0 2.09867 0 4.6875V15.3125C0 17.9013 2.09867 20 4.6875 20H15.3125C17.9013 20 20 17.9013 20 15.3125V4.6875C20 2.09867 17.9013 0 15.3125 0Z" fill="#0A66C2"/>
                    <path d="M14.4309 17.0066H16.7176C16.8004 17.0066 16.8799 16.9737 16.9385 16.9151C16.9971 16.8566 17.0301 16.7771 17.0301 16.6942L17.0312 11.8628C17.0312 9.33758 16.4871 7.39656 13.5361 7.39656C12.4143 7.35484 11.3564 7.93313 10.7855 8.89875C10.7828 8.90344 10.7785 8.90709 10.7734 8.90914C10.7684 8.91119 10.7628 8.91153 10.7575 8.9101C10.7523 8.90867 10.7476 8.90556 10.7443 8.90124C10.7409 8.89692 10.7391 8.89163 10.7391 8.88617V7.94219C10.7391 7.85931 10.7061 7.77982 10.6475 7.72122C10.5889 7.66261 10.5094 7.62969 10.4266 7.62969H8.25648C8.1736 7.62969 8.09412 7.66261 8.03551 7.72122C7.97691 7.77982 7.94398 7.85931 7.94398 7.94219V16.6937C7.94398 16.7766 7.97691 16.8561 8.03551 16.9147C8.09412 16.9733 8.1736 17.0062 8.25648 17.0062H10.543C10.6259 17.0062 10.7054 16.9733 10.764 16.9147C10.8226 16.8561 10.8555 16.7766 10.8555 16.6937V12.3677C10.8555 11.1445 11.0876 9.95992 12.6041 9.95992C14.099 9.95992 14.1184 11.3596 14.1184 12.447V16.6941C14.1184 16.777 14.1513 16.8565 14.2099 16.9151C14.2685 16.9737 14.348 17.0066 14.4309 17.0066ZM2.96875 4.65836C2.96875 5.58531 3.7318 6.34797 4.65875 6.34797C5.58547 6.34789 6.34805 5.58477 6.34805 4.65805C6.34789 3.73133 5.58523 2.96875 4.65844 2.96875C3.73141 2.96875 2.96875 3.73148 2.96875 4.65836ZM3.51242 17.0066H5.80203C5.88491 17.0066 5.9644 16.9737 6.023 16.9151C6.08161 16.8565 6.11453 16.777 6.11453 16.6941V7.94219C6.11453 7.85931 6.08161 7.77982 6.023 7.72122C5.9644 7.66261 5.88491 7.62969 5.80203 7.62969H3.51242C3.42954 7.62969 3.35006 7.66261 3.29145 7.72122C3.23285 7.77982 3.19992 7.85931 3.19992 7.94219V16.6941C3.19992 16.777 3.23285 16.8565 3.29145 16.9151C3.35006 16.9737 3.42954 17.0066 3.51242 17.0066Z" fill="white"/>
                  </g>
                  <defs>
                    <clipPath id="clip0_70_43">
                      <rect width="20" height="20" fill="white"/>
                    </clipPath>
                  </defs>
                </svg>
              </div>
              <div className="w-[30px] h-[30px] rounded-[5px] bg-[#292929] flex items-center justify-center cursor-pointer">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g clipPath="url(#clip0_90_2)">
                    <path d="M15.3125 0H4.6875C2.09867 0 0 2.09867 0 4.6875V15.3125C0 17.9013 2.09867 20 4.6875 20H15.3125C17.9013 20 20 17.9013 20 15.3125V4.6875C20 2.09867 17.9013 0 15.3125 0Z" fill="url(#paint0_radial_90_2)"/>
                    <path d="M15.3125 0H4.6875C2.09867 0 0 2.09867 0 4.6875V15.3125C0 17.9013 2.09867 20 4.6875 20H15.3125C17.9013 20 20 17.9013 20 15.3125V4.6875C20 2.09867 17.9013 0 15.3125 0Z" fill="url(#paint1_radial_90_2)"/>
                    <path d="M10.0007 2.1875C7.87898 2.1875 7.61266 2.1968 6.77938 2.23469C5.94766 2.27281 5.37992 2.40445 4.8832 2.59766C4.3693 2.79719 3.93344 3.06414 3.49922 3.49852C3.06461 3.93281 2.79766 4.36867 2.5975 4.88234C2.40375 5.37922 2.27195 5.94719 2.23453 6.77852C2.19727 7.61188 2.1875 7.87828 2.1875 10.0001C2.1875 12.1219 2.19688 12.3873 2.23469 13.2206C2.27297 14.0523 2.40461 14.6201 2.59766 15.1168C2.79734 15.6307 3.0643 16.0666 3.49867 16.5008C3.93281 16.9354 4.36867 17.203 4.88219 17.4025C5.3793 17.5957 5.94711 17.7273 6.77867 17.7655C7.61203 17.8034 7.87813 17.8127 9.99977 17.8127C12.1217 17.8127 12.3872 17.8034 13.2205 17.7655C14.0522 17.7273 14.6205 17.5957 15.1177 17.4025C15.6313 17.203 16.0666 16.9354 16.5006 16.5008C16.9352 16.0666 17.2021 15.6307 17.4023 15.117C17.5944 14.6201 17.7262 14.0522 17.7653 13.2208C17.8027 12.3875 17.8125 12.1219 17.8125 10.0001C17.8125 7.87828 17.8027 7.61203 17.7653 6.77867C17.7262 5.94695 17.5944 5.3793 17.4023 4.88258C17.2021 4.36867 16.9352 3.93281 16.5006 3.49852C16.0661 3.06398 15.6315 2.79703 15.1172 2.59773C14.6191 2.40445 14.0511 2.27273 13.2194 2.23469C12.386 2.1968 12.1207 2.1875 9.99828 2.1875H10.0007ZM9.29984 3.59539C9.50789 3.59508 9.74 3.59539 10.0007 3.59539C12.0867 3.59539 12.3339 3.60289 13.1577 3.64031C13.9194 3.67516 14.3328 3.80242 14.6082 3.90938C14.9728 4.05094 15.2327 4.22023 15.506 4.49375C15.7795 4.76719 15.9487 5.02758 16.0906 5.39219C16.1976 5.66719 16.325 6.08063 16.3597 6.84234C16.3971 7.66594 16.4052 7.91328 16.4052 9.99828C16.4052 12.0833 16.3971 12.3307 16.3597 13.1542C16.3248 13.9159 16.1976 14.3294 16.0906 14.6045C15.9491 14.9691 15.7795 15.2287 15.506 15.502C15.2326 15.7754 14.973 15.9446 14.6082 16.0863C14.3331 16.1937 13.9194 16.3206 13.1577 16.3555C12.3341 16.3929 12.0867 16.401 10.0007 16.401C7.91461 16.401 7.66734 16.3929 6.84383 16.3555C6.08211 16.3203 5.66867 16.193 5.39305 16.0861C5.02852 15.9445 4.76805 15.7752 4.49461 15.5018C4.22117 15.2284 4.05195 14.9686 3.91 14.6038C3.80305 14.3287 3.67562 13.9153 3.64094 13.1536C3.60352 12.33 3.59602 12.0827 3.59602 9.99633C3.59602 7.91008 3.60352 7.66398 3.64094 6.84039C3.67578 6.07867 3.80305 5.66523 3.91 5.38984C4.05164 5.02523 4.22117 4.76484 4.49469 4.49141C4.76813 4.21797 5.02852 4.04867 5.39312 3.9068C5.66852 3.79938 6.08211 3.67242 6.84383 3.63742C7.56453 3.60484 7.84383 3.59508 9.29984 3.59344V3.59539ZM14.171 4.89258C13.6534 4.89258 13.2335 5.31211 13.2335 5.82977C13.2335 6.34734 13.6534 6.76727 14.171 6.76727C14.6886 6.76727 15.1085 6.34734 15.1085 5.82977C15.1085 5.31219 14.6886 4.89227 14.171 4.89227V4.89258ZM10.0007 5.98797C7.78508 5.98797 5.98867 7.78438 5.98867 10.0001C5.98867 12.2158 7.78508 14.0113 10.0007 14.0113C12.2164 14.0113 14.0122 12.2158 14.0122 10.0001C14.0122 7.78445 12.2163 5.98797 10.0005 5.98797H10.0007ZM10.0007 7.39586C11.4389 7.39586 12.6049 8.56172 12.6049 10.0001C12.6049 11.4383 11.4389 12.6043 10.0007 12.6043C8.56242 12.6043 7.39656 11.4383 7.39656 10.0001C7.39656 8.56172 8.56242 7.39586 10.0007 7.39586Z" fill="white"/>
                  </g>
                  <defs>
                    <radialGradient id="paint0_radial_90_2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(5.3125 21.5404) rotate(-90) scale(19.8215 18.4355)">
                      <stop stopColor="#FFDD55"/>
                      <stop offset="0.1" stopColor="#FFDD55"/>
                      <stop offset="0.5" stopColor="#FF543E"/>
                      <stop offset="1" stopColor="#C837AB"/>
                    </radialGradient>
                    <radialGradient id="paint1_radial_90_2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(-3.35008 1.4407) rotate(78.681) scale(8.86031 36.5225)">
                      <stop stopColor="#3771C8"/>
                      <stop offset="0.128" stopColor="#3771C8"/>
                      <stop offset="1" stopColor="#6600FF" stopOpacity="0"/>
                    </radialGradient>
                    <clipPath id="clip0_90_2">
                      <rect width="20" height="20" fill="white"/>
                    </clipPath>
                  </defs>
                </svg>
              </div>
              <div className="w-[30px] h-[30px] rounded-[5px] bg-[#292929] flex items-center justify-center cursor-pointer">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g clipPath="url(#clip0_90_8)">
                    <path d="M18.2265 0.7547H1.77495C1.21145 0.7547 0.754639 1.21151 0.754639 1.77501V18.2266C0.754639 18.7901 1.21145 19.2469 1.77495 19.2469H18.2265C18.79 19.2469 19.2468 18.7901 19.2468 18.2266V1.77501C19.2468 1.21151 18.79 0.7547 18.2265 0.7547Z" fill="#3D5A98"/>
                    <path d="M13.5125 19.2453V12.0843H15.9157L16.275 9.29372H13.5125V7.51247C13.5125 6.70466 13.7375 6.1531 14.8954 6.1531H16.3735V3.6531C15.6577 3.5785 14.9384 3.54303 14.2188 3.54685C12.0907 3.54685 10.625 4.84372 10.625 7.23591V9.29372H8.22192V12.0843H10.625V19.2453H13.5125Z" fill="white"/>
                  </g>
                  <defs>
                    <clipPath id="clip0_90_8">
                      <rect width="20" height="20" rx="2" fill="white"/>
                    </clipPath>
                  </defs>
                </svg>
              </div>
              <div className="w-[30px] h-[30px] rounded-[5px] bg-[#292929] flex items-center justify-center cursor-pointer">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11 1.83331C9.79626 1.83331 8.60426 2.07042 7.49211 2.53108C6.37996 2.99175 5.36943 3.66696 4.51823 4.51817C2.79915 6.23725 1.83337 8.56883 1.83337 11C1.83337 15.0516 4.46421 18.4891 8.10337 19.7083C8.56171 19.7816 8.70837 19.4975 8.70837 19.25V17.7008C6.16921 18.2508 5.62837 16.4725 5.62837 16.4725C5.20671 15.4091 4.61087 15.125 4.61087 15.125C3.77671 14.5566 4.67504 14.575 4.67504 14.575C5.59171 14.6391 6.07754 15.5191 6.07754 15.5191C6.87504 16.9125 8.22254 16.5 8.74504 16.28C8.82754 15.6841 9.06587 15.2808 9.32254 15.0516C7.28754 14.8225 5.15171 14.0341 5.15171 10.5416C5.15171 9.52415 5.50004 8.70831 6.09587 8.05748C6.00421 7.82831 5.68337 6.87498 6.18754 5.63748C6.18754 5.63748 6.95754 5.38998 8.70837 6.57248C9.43254 6.37081 10.2209 6.26998 11 6.26998C11.7792 6.26998 12.5675 6.37081 13.2917 6.57248C15.0425 5.38998 15.8125 5.63748 15.8125 5.63748C16.3167 6.87498 15.9959 7.82831 15.9042 8.05748C16.5 8.70831 16.8484 9.52415 16.8484 10.5416C16.8484 14.0433 14.7034 14.8133 12.6592 15.0425C12.9892 15.3266 13.2917 15.8858 13.2917 16.7383V19.25C13.2917 19.4975 13.4384 19.7908 13.9059 19.7083C17.545 18.48 20.1667 15.0516 20.1667 11C20.1667 9.7962 19.9296 8.6042 19.4689 7.49205C19.0083 6.3799 18.3331 5.36937 17.4819 4.51817C16.6306 3.66696 15.6201 2.99175 14.508 2.53108C13.3958 2.07042 12.2038 1.83331 11 1.83331Z" fill="white"/>
                </svg>
              </div>
            </div>
            <div className="flex items-center gap-3 md:gap-5 cursor-pointer">
              <div className="text-white font-rubik text-[16px] md:text-[20px] font-normal">
                Get My Cv
              </div>
              <svg width="45" height="16" viewBox="0 0 45 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M44.7071 8.70711C45.0976 8.31658 45.0976 7.68342 44.7071 7.29289L38.3431 0.928932C37.9526 0.538408 37.3195 0.538408 36.9289 0.928932C36.5384 1.31946 36.5384 1.95262 36.9289 2.34315L42.5858 8L36.9289 13.6569C36.5384 14.0474 36.5384 14.6805 36.9289 15.0711C37.3195 15.4616 37.9526 15.4616 38.3431 15.0711L44.7071 8.70711ZM0 9H44V7H0V9Z" fill="#F1F1F1"/>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Work Section */}
      <section className="px-5 md:px-[88px] py-16 md:py-[100px] relative z-[5]">
        {/* First Project */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-[87px] items-start mb-16 md:mb-[100px]">
          <div className="flex-1 lg:max-w-[492px]">
            <h3 className="text-white font-rubik text-[24px] md:text-[35px] font-medium mb-2 md:mb-[10px]">
              Sarana Prasarana, SMK Taruna Bhakti
            </h3>
            <p className="text-white font-rubik text-[16px] md:text-[20px] font-medium mb-4 md:mb-6">
              As Front-end, UI/UX Designer
            </p>
            <p className="text-[#3c3a47] font-rubik text-[14px] md:text-[20px] font-medium text-justify mb-8 md:mb-10">
              I have been assigned a task by the head of my department to create a website for the facilities and infrastructure that will be used in the school. The website development team consists of 5 people, including myself. This website has already been uploaded to the school server and maybe will be used in the future. features on this website include the borrowing and returning of items available at the school.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-12">
              <div className="flex items-center gap-3 md:gap-5 cursor-pointer">
                <div className="text-white font-rubik text-[16px] md:text-[20px] font-normal">
                  Visit Site
                </div>
                <svg width="45" height="16" viewBox="0 0 45 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M44.7071 8.70711C45.0976 8.31658 45.0976 7.68342 44.7071 7.29289L38.3431 0.928932C37.9526 0.538408 37.3195 0.538408 36.9289 0.928932C36.5384 1.31946 36.5384 1.95262 36.9289 2.34315L42.5858 8L36.9289 13.6569C36.5384 14.0474 36.5384 14.6805 36.9289 15.0711C37.3195 15.4616 37.9526 15.4616 38.3431 15.0711L44.7071 8.70711ZM0 9H44V7H0V9Z" fill="#F1F1F1"/>
                </svg>
              </div>
              <div className="w-[85px] md:w-[95px] h-[26px] md:h-[29px] rounded-[5px] bg-[#35324d] flex items-center justify-center gap-2 cursor-pointer">
                <div className="text-white font-rubik text-[13px] md:text-[15px] font-normal">
                  Github
                </div>
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="md:w-5 md:h-5">
                  <g clipPath="url(#clip0_218_5)">
                    <path d="M7.49996 15.8334C3.33329 17.0834 3.33329 13.75 1.66663 13.3334M13.3333 18.3334V15.1084C13.3646 14.711 13.3109 14.3115 13.1758 13.9365C13.0407 13.5615 12.8274 13.2195 12.55 12.9334C15.1666 12.6417 17.9166 11.65 17.9166 7.10003C17.9164 5.93655 17.4689 4.8177 16.6666 3.97503C17.0465 2.95712 17.0196 1.83199 16.5916 0.833363C16.5916 0.833363 15.6083 0.541696 13.3333 2.0667C11.4233 1.54905 9.40995 1.54905 7.49996 2.0667C5.22496 0.541696 4.24163 0.833363 4.24163 0.833363C3.81361 1.83199 3.78675 2.95712 4.16663 3.97503C3.3584 4.82395 2.91039 5.95292 2.91663 7.12503C2.91663 11.6417 5.66663 12.6334 8.28329 12.9584C8.00912 13.2417 7.79768 13.5795 7.66272 13.95C7.52775 14.3204 7.4723 14.7151 7.49996 15.1084V18.3334" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </g>
                  <defs>
                    <clipPath id="clip0_218_5">
                      <rect width="20" height="20" fill="white"/>
                    </clipPath>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/c08c6787c5e6799480411938c9cb242c21784469?width=1536"
            alt="Sarana Prasarana Project"
            className="w-full lg:w-[600px] xl:w-[768px] h-[250px] md:h-[350px] lg:h-[439px] rounded-[10px] flex-shrink-0 object-cover"
          />
        </div>

        {/* Second Project */}
        <div className="flex flex-col lg:flex-row-reverse gap-8 lg:gap-[87px] items-start mb-16 md:mb-[100px]">
          <div className="flex-1 lg:max-w-[492px]">
            <h3 className="text-white font-rubik text-[24px] md:text-[35px] font-medium mb-2 md:mb-[10px]">
              Zenit- School E-Commerce
            </h3>
            <p className="text-white font-rubik text-[16px] md:text-[20px] font-medium mb-4 md:mb-6">
              As UI/UX Designer
            </p>
            <p className="text-[#3c3a47] font-rubik text-[14px] md:text-[20px] font-medium text-justify mb-8 md:mb-10">
              I have been assigned a task by the head of my department to create a website for the facilities and infrastructure that will be used in the school. The website development team consists of 5 people, including myself. This website has already been uploaded to the school server and maybe will be used in the future. features on this website include the borrowing and returning of items available at the school.
            </p>
          </div>
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/ae8739c2b25b1a9064c58463432bfaac957ba8d3?width=1536"
            alt="Zenit E-Commerce Project"
            className="w-full lg:w-[600px] xl:w-[768px] h-[250px] md:h-[350px] lg:h-[439px] rounded-[10px] flex-shrink-0 object-cover"
          />
        </div>
      </section>

      {/* Contact Section */}
      <section className="px-5 md:px-[107px] py-16 md:py-[100px] text-center relative z-[5]">
        <h2 className="text-white font-rubik text-[32px] md:text-[64px] lg:text-[100px] font-normal mb-8 md:mb-10 max-w-full md:max-w-[1226px] mx-auto leading-tight">
          Let's Make Something Great Together.
        </h2>
        <div className="text-white font-rubik text-[16px] md:text-[24px] lg:text-[30px] font-normal max-w-full md:max-w-[939px] mx-auto">
          <span>Have a project, or want to talk? Say Hi to </span>
          <span className="underline cursor-pointer">Kgs.farhanaziz@gmail.com</span>
        </div>
      </section>
    </div>
  );
}
