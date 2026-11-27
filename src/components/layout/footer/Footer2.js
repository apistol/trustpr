import Link from "next/link";

const Footer2 = () => {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="tj-footer-section footer-2 section-gap-x" style={{ background: "#1a1a1a" }}>
			<div className="container">
				<div className="row justify-content-center">
					<div className="col-12 col-lg-8 text-center">
						<div className="wow fadeInUp" data-wow-delay=".3s" style={{ padding: "60px 0" }}>
							{/* Logo */}
							<div style={{ marginBottom: "30px" }}>
								<Link href="/" style={{ 
									fontSize: "32px", 
									fontWeight: "600", 
									color: "#fff",
									textDecoration: "none",
									fontFamily: "var(--tj-ff-heading)"
								}}>
									TrustPR
								</Link>
							</div>

							{/* Descriere */}
							<p style={{ 
								color: "rgba(255,255,255,0.7)", 
								fontSize: "17px", 
								lineHeight: "1.7",
								maxWidth: "500px",
								margin: "0 auto 30px"
							}}>
								Agenție boutique de PR și comunicare
							</p>

							{/* Contact WhatsApp */}
							<div style={{ marginBottom: "40px" }}>
								<a 
									href="https://wa.me/40762552951" 
									target="_blank" 
									rel="noopener noreferrer"
									style={{
										display: "inline-flex",
										alignItems: "center",
										gap: "10px",
										color: "#fff",
										fontSize: "18px",
										textDecoration: "none",
										padding: "12px 24px",
										border: "1px solid rgba(255,255,255,0.3)",
										borderRadius: "4px",
										transition: "all 0.3s ease"
									}}
								>
									<i className="fa-brands fa-whatsapp" style={{ fontSize: "20px" }}></i>
									Hai să vorbim
								</a>
							</div>

							{/* Email */}
							<div style={{ marginBottom: "40px" }}>
								<a 
									href="mailto:contact@trustpr.ro"
									style={{
										color: "rgba(255,255,255,0.7)",
										fontSize: "16px",
										textDecoration: "none",
										borderBottom: "1px solid rgba(255,255,255,0.3)",
										paddingBottom: "2px"
									}}
								>
									contact@trustpr.ro
								</a>
							</div>
						</div>
					</div>
				</div>

				{/* Copyright */}
				<div className="row">
					<div className="col-12">
						<div style={{ 
							borderTop: "1px solid rgba(255,255,255,0.1)", 
							padding: "24px 0",
							textAlign: "center"
						}}>
							<p style={{ 
								color: "rgba(255,255,255,0.4)", 
								fontSize: "14px",
								margin: 0
							}}>
								© {currentYear} TrustPR. Toate drepturile rezervate.
							</p>
						</div>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer2;
