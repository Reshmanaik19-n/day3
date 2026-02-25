import Image from "next/image"
import imageFile from "./image.png" 

export default function Page() {

  const users = [
    {
      name: "Reshma",
      role: "Frontend Developer",
      desc: "Passionate about building responsive web apps using Next.js."
    },
    {
      name: "Krithi",
      role: "UI/UX Designer",
      desc: "Focused on creating clean and user-friendly designs."
    },
    {
      name: "Sahana",
      role: "Backend Developer",
      desc: "Loves working with APIs and database management."
    }
  ]

  return (
    <div 
      style={{ 
        backgroundColor: "#e7e728",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "30px",
        flexWrap: "wrap",
        fontFamily: "Times New Roman, Times, serif"
      }}
    >
      {users.map((user, index) => (
        <div
          key={index}
          style={{
            backgroundColor: "white",
            padding: "25px",
            borderRadius: "15px",
            width: "280px",
            textAlign: "center",
            boxShadow: "0 8px 20px rgba(0,0,0,0.2)"
          }}
        >
          <Image
            src={imageFile}
            alt="Profile Picture"
            width={100}
            height={100}
            style={{
              borderRadius: "50%",
              marginBottom: "15px"
            }}
          />

          <h2 style={{ margin: "8px 0", color: "#021210" }}>
            {user.name}
          </h2>

          <p style={{ color: "gray", fontSize: "14px" }}>
            {user.role}
          </p>

          <p style={{ fontSize: "13px", marginTop: "8px" }}>
            {user.desc}
          </p>

          <a
            href="https://www.linkedin.com/in/reshma-naik-a-2329bb292/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              marginTop: "12px",
              padding: "6px 12px",
              borderRadius: "6px",
              backgroundColor: "#0A66C2",
              color: "white",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: "bold"
            }}
          >
            Visit LinkedIn
          </a>
        </div>
      ))}
    </div>
  )
}