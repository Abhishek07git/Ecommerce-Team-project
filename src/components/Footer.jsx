function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 mt-10">
      <div className="max-w-7xl mx-auto px-4 flex justify-between">
        <p>© {new Date().getFullYear()} EyewearStore. All rights reserved.</p>
        <div className="space-x-4">
          <a href="#">Facebook</a>
          <a href="#">Instagram</a>
          <a href="#">Twitter</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
