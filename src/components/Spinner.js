function Spinner() {
  return (
    <div className="fixed inset-0 flex items-center justify-center">
      <div className="relative flex items-center justify-center">
        <div className="absolute w-20 h-20 bg-green-400 rounded-full animate-ping opacity-30"></div>
        <div className="w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    </div>
  );
}

export default Spinner;
