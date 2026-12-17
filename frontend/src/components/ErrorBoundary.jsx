import React from "react";

class ErrorBoundary extends React.Component{
    
    constructor(props) {
        super(props);

        this.state = {
            hasError: false
        };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Error detected in the boundary!");
        console.error("BOUNDARY Error Message: ", error);
        console.error("Component Stack: ", errorInfo.componentStack);
    }

    handleRefresh = () => {
        window.location.reload();
    };

    render() {

        if(this.state.hasError) {
            return(
                <>
                <div className="error-boundary mt-20">
                    <h2 className="">Something went terribly wrong! Click refresh to refresh the page.</h2>
                    <button 
                        onClick={this.handleRefresh}
                        className="mt-10 border hover:bg-sky-600 p-2 font-bold"
                    >
                        REFRESH PAGE
                    </button>
                </div>
                </>
            )
            
        }

        return this.props.children;

    }

}

export default ErrorBoundary;