export default function Footer() {
    return (
        <footer style={{ paddingInline: "24px" }}>
            <small>
                © {new Date().getFullYear()} Online Shop. All rights reserved.
            </small>
        </footer>
    );
}